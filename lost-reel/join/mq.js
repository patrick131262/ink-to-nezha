/* Tiny MQTT 3.1.1 client over secure WebSocket (QoS 0 only, no dependencies).
   Used by the big screen (host) and the phones to pass small JSON messages
   through a free public relay. Nothing personal is sent: only a nickname and answers. */
(function (g) {
  'use strict';
  var BROKERS = [
    'wss://broker.emqx.io:8084/mqtt',
    'wss://test.mosquitto.org:8081/mqtt',
    'wss://broker.hivemq.com:8884/mqtt'
  ];
  var te = new TextEncoder(), td = new TextDecoder();
  function u16(n) { return [(n >> 8) & 255, n & 255]; }
  function str(s) { var b = te.encode(s), a = u16(b.length); for (var i = 0; i < b.length; i++) a.push(b[i]); return a; }
  function varlen(n) { var a = []; do { var d = n % 128; n = Math.floor(n / 128); if (n) d |= 128; a.push(d); } while (n); return a; }
  function packet(h, body) { var v = varlen(body.length), out = new Uint8Array(1 + v.length + body.length); out[0] = h; out.set(v, 1); out.set(body, 1 + v.length); return out; }

  function MQ(o) {
    o = o || {};
    this.broker = o.broker || 0;
    this.fixed = !!o.fixed;
    this.id = 'lr' + Math.random().toString(36).slice(2, 12);
    this.subs = []; this.queue = [];
    this.onmessage = o.onmessage || function () {};
    this.onstatus = o.onstatus || function () {};
    this.ok = false; this.tries = 0; this.stopped = false; this.mid = 0;
    this.open();
  }
  MQ.BROKERS = BROKERS;

  MQ.prototype.open = function () {
    var self = this; if (this.stopped) return;
    var ws; this.buf = new Uint8Array(0);
    this.onstatus('connecting', this.broker);
    try { ws = new WebSocket(BROKERS[this.broker], ['mqtt']); } catch (e) { return this.fail(); }
    ws.binaryType = 'arraybuffer'; this.ws = ws;
    var timer = setTimeout(function () { if (!self.ok) { try { ws.close(); } catch (e) {} } }, 7000);
    ws.onopen = function () { ws.send(packet(0x10, str('MQTT').concat([4, 2], u16(60), str(self.id)))); };
    ws.onmessage = function (e) { self.data(new Uint8Array(e.data)); };
    ws.onerror = function () {};
    ws.onclose = function () {
      clearTimeout(timer); clearInterval(self.ping);
      if (ws !== self.ws) return;
      var was = self.ok; self.ok = false;
      if (self.stopped) return;
      if (was) { self.onstatus('lost', self.broker); setTimeout(function () { self.open(); }, 1200); }
      else self.fail();
    };
  };
  MQ.prototype.fail = function () {
    var self = this; this.tries++;
    if (!this.fixed) this.broker = (this.broker + 1) % BROKERS.length;
    this.onstatus('retry', this.broker);
    setTimeout(function () { self.open(); }, Math.min(5000, 600 * this.tries));
  };
  MQ.prototype.data = function (chunk) {
    var b = new Uint8Array(this.buf.length + chunk.length); b.set(this.buf); b.set(chunk, this.buf.length); this.buf = b;
    for (;;) {
      if (this.buf.length < 2) return;
      var mult = 1, len = 0, i = 1, d;
      do { if (i >= this.buf.length) return; d = this.buf[i++]; len += (d & 127) * mult; mult *= 128; } while (d & 128);
      if (this.buf.length < i + len) return;
      var h = this.buf[0], body = this.buf.slice(i, i + len);
      this.buf = this.buf.slice(i + len);
      this.handle(h, body);
    }
  };
  MQ.prototype.handle = function (h, body) {
    var self = this, type = h >> 4;
    if (type === 2) {
      if (body[1] !== 0) { try { this.ws.close(); } catch (e) {} return; }
      this.ok = true; this.tries = 0; this.fixed = true;
      this.subs.forEach(function (t) { self.sendSub(t); });
      var q = this.queue; this.queue = [];
      q.forEach(function (x) { try { self.ws.send(x.p); } catch (e) {} });
      this.ping = setInterval(function () { try { self.ws.send(new Uint8Array([0xC0, 0])); } catch (e) {} }, 25000);
      this.onstatus('online', this.broker);
    } else if (type === 3) {
      var qos = (h >> 1) & 3, tl = (body[0] << 8) | body[1], topic = td.decode(body.subarray(2, 2 + tl)), o = 2 + tl;
      if (qos) o += 2;
      var txt = td.decode(body.subarray(o)); if (!txt) return;
      var msg; try { msg = JSON.parse(txt); } catch (e) { return; }
      try { this.onmessage(topic, msg); } catch (e) { if (g.console) console.error(e); }
    }
  };
  MQ.prototype.sendSub = function (t) {
    this.mid = (this.mid % 65000) + 1;
    try { this.ws.send(packet(0x82, u16(this.mid).concat(str(t), [0]))); } catch (e) {}
  };
  MQ.prototype.subscribe = function (t) { if (this.subs.indexOf(t) < 0) this.subs.push(t); if (this.ok) this.sendSub(t); };
  MQ.prototype.publish = function (t, obj, retain) {
    var payload = obj == null ? [] : Array.from(te.encode(JSON.stringify(obj)));
    var p = packet(0x30 | (retain ? 1 : 0), str(t).concat(payload));
    if (this.ok) { try { this.ws.send(p); return; } catch (e) {} }
    if (retain) this.queue = this.queue.filter(function (x) { return x.t !== t; });
    this.queue.push({ t: t, p: p });
    if (this.queue.length > 50) this.queue.shift();
  };
  MQ.prototype.close = function () { this.stopped = true; clearInterval(this.ping); try { this.ws.close(); } catch (e) {} };

  g.MQ = MQ;
})(window);
