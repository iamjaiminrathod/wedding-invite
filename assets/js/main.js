// Intro video, background music, scratch card, and calendar feature.
(function() {
  (function() {
    'use strict';
    var a = document['querySelector']('.intro'),
      b = a['querySelector']('.film__video'),
      c = a['querySelector']('.film__end'),
      d = a['querySelector']('.film__play'),
      e = a['querySelector']('.film__skip'), 
      f = document['querySelector']('.music'),
      g = document['querySelector']('.music-toggle'),
      h = document['documentElement'],
      i = window['matchMedia']('(prefers-reduced-motion: reduce)')['matches'],
      j = navigator['connection'],
      k = !!j && (j['saveData'] || /2g|3g/ ['test'](j['effectiveType'] || '')),
      l = 0x3,
      m = 'idle',
      n = 0x0;
    if ('scrollRestoration' in history) history['scrollRestoration'] = 'manual';
    window['scrollTo'](0x0, 0x0), h['classList']['add']('is-locked');

    function o(J, K, L) {
      var M = document['createElement'](J);
      if (K) M['className'] = K;
      if (L) M['textContent'] = L;
      return M;
    }

    function p(J, K) {
      var L = J['replace'](/\.(png|webp)$/i, ''),
        M = o('div', 'bf-flight ' + K);
      M['setAttribute']('aria-hidden', 'true');
      var N = o('div', 'bf-tilt'),
        O = o('div', 'bf-wings');
      return [
        ['bf-wing bf-wing--left', '-wing-left.png'],
        ['bf-wing bf-wing--right', '-wing-right.png'],
        ['bf-body', '-body.png']
      ]['forEach'](function(P) {
        var Q = o('img', P[0x0]);
        Q['src'] = L + P[0x1], Q['width'] = 0xf0, Q['height'] = 0x9d, Q['alt'] = '', Q['decoding'] = 'async', O['appendChild'](Q);
      }), N['appendChild'](O), M['appendChild'](N), {
        'el': M,
        'tilt': N
      };
    }
    var q = null;

    function r() {
      if (q) return q;
      return c['src'] = c['dataset']['src'], c['decode'] ? q = c['decode']()['then'](function() {
        return !![];
      }, function() {
        return ![];
      }) : q = new Promise(function(J) {
        if (c['complete'] && c['naturalWidth']) return J(!![]);
        c['onload'] = function() {
          J(!![]);
        }, c['onerror'] = function() {
          J(![]);
        };
      }), q;
    }

    function s() {
      return r()['then'](function(J) {
        if (!J) return ![];
        return a['classList']['add']('is-still'), setTimeout(function() {
          b['pause'](), b['removeAttribute']('src'), b['load'](), b['hidden'] = !![];
        }, 0x2bc), !![];
      });
    }

    function t() {
      if (m === 'ended') return;
      m = 'ended', clearTimeout(n), a['classList']['remove']('is-waiting'), a['classList']['add']('is-opening', 'is-playing', 'is-ended'), h['classList']['remove']('is-locked'), g['classList']['add']('is-shown'), E(!![]), w();
    }
    var u = [];

    function v(J) {
      u['push'](J);
    }

    function w() {
      setTimeout(function() {
        h['classList']['add']('is-ready'), u['splice'](0x0)['forEach'](function(J) {
          J();
        }), document['querySelectorAll']('main source[data-srcset]')['forEach'](function(J) {
          J['srcset'] = J['dataset']['srcset'], J['removeAttribute']('data-srcset');
        }), document['querySelectorAll']('main img[data-src]')['forEach'](function(J) {
          J['src'] = J['dataset']['src'], J['removeAttribute']('data-src');
        });
      }, 0x0);
    }

    function x() {
      if (m !== 'opening') return;
      m = 'playing', clearTimeout(n), a['classList']['remove']('is-waiting');
      var J = function() {
        a['classList']['add']('is-playing');
      };
      if (b['requestVideoFrameCallback']) b['requestVideoFrameCallback'](J);
      else requestAnimationFrame(J);
    }

    function y() {
      if (m !== 'idle') return;
      m = 'opening', a['classList']['add']('is-opening'), D(), n = setTimeout(function() {
        if (m === 'opening') a['classList']['add']('is-waiting');
      }, 0x12c);
      var J = b['play']();
      if (J && J['catch']) J['catch'](z);
    }

    function z() {
      if (m === 'ended') return;
      b['pause'](), s()['then'](function(J) {
        if (!J) A();
        t();
      });
    }

    function A() {
      if (!b['getAttribute']('src')) b['src'] = b['dataset']['src'];
      var J = function() {
        b['currentTime'] = Math['max'](0x0, b['duration'] - 0.05);
      };
      if (b['readyState'] >= 0x1) J();
      else b['addEventListener']('loadedmetadata', J, {
        'once': !![]
      });
    }
    b['addEventListener']('playing', x), b['addEventListener']('timeupdate', function() {
      if (b['currentTime'] >= l) r();
    }), b['addEventListener']('ended', function() {
      t(), s();
    }), b['addEventListener']('error', function() {
      if (m !== 'idle') z();
    });
    i ? (a['classList']['add']('is-opening'), D['disabled'] = !![], z()) : (b['src'] = b['dataset']['src'], d['addEventListener']('click', y), e['addEventListener']('click', function() {
      D(), z();
    }));

    function B() {
      if (f['preload'] === 'none') f['preload'] = 'auto';
      var J = f['play']();
      if (J && J['catch']) J['catch'](function() {});
    }
    var C = ![];

    function D() {
      if (D['disabled']) return;
      if (k) C = !![];
      else B();
    }

    function E(J) {
      if (!C) return;
      var K = b['buffered'],
        L = K['length'] && b['duration'] && K['end'](K['length'] - 0x1) >= b['duration'] - 0.25;
      if (J || L) {
        C = ![];
        if (document['hidden']) G = !![];
        else B();
      }
    }
    b['addEventListener']('progress', function() {
      E(![]);
    });

    function F(J) {
      g['classList']['toggle']('is-muted', !J), g['setAttribute']('aria-pressed', String(J)), g['setAttribute']('aria-label', J ? 'Turn music off' : 'Turn music on');
    }
    f['addEventListener']('play', function() {
      F(!![]);
    }), f['addEventListener']('pause', function() {
      F(![]);
    }), g['addEventListener']('click', function() {
      C = ![], D['disabled'] = ![];
      if (f['paused']) B();
      else f['pause']();
    });
    var G = ![];
    document['addEventListener']('visibilitychange', function() {
      if (document['hidden']) G = G || !f['paused'], f['pause']();
      else G && (G = ![], B());
    }), window['addEventListener']('pagehide', function() {
      f['pause']();
    }), document['querySelectorAll']('.arch')['forEach'](function(J) {
      Array['prototype']['forEach']['call'](J['children'], function(K, L) {
        K['style']['setProperty']('--i', L);
      });
    });
    if ('IntersectionObserver' in window) {
      var H = new IntersectionObserver(function(J) {
        J['forEach'](function(K) {
          if (!K['isIntersecting']) return;
          K['target']['classList']['add']('is-visible'), H['unobserve'](K['target']);
        });
      }, {
        'rootMargin': '0px 0px -12% 0px'
      });
      document['querySelectorAll']('.reveal')['forEach'](function(J) {
        H['observe'](J);
      });
      var I = new IntersectionObserver(function(J) {
        J['forEach'](function(K) {
          K['target']['classList']['toggle']('is-offscreen', !K['isIntersecting']);
        });
      });
      document['querySelectorAll']('.intro, .invitation, .save-date, .functions, .thanks, .foot')['forEach'](function(J) {
        I['observe'](J);
      });
    } else document['querySelectorAll']('.reveal')['forEach'](function(J) {
      J['classList']['add']('is-visible');
    });
    (function J() {
        var K = document['querySelector']('.save-date');
        if (!K) return;
        var L = K['querySelector']('.heart'),
          M = L['querySelector']('.heart__foil'),
          N = L['querySelector']('.heart__hand'),
          O = L['querySelector']('.heart__burst'),
          P = K['querySelector']('.save-date__hint'),
          Q = K['querySelector']('.save-btn'),
          R = M['getContext']('2d', {
            'willReadFrequently': !![]
          });
        if (!R) return;
        var S = 'M50 87C22 67 2 50 2 27 2 12 13 2 26 2c11 0 19 6 24 15C55 8 63 2 74 2c13 0 24 10 24 25 0 23-20 40-48 60Z',
          T = 0.35,
          U = 0x960,
          V = 0x10,
          W = ![],
          X = ![],
          Y = ![],
          Z = null,
          a0 = 0x14,
          a1 = null,
          a2 = 0x0,
          a3 = 0x0,
          a4 = 0x0;

        function a5() {
          var ak = M['getBoundingClientRect']();
          if (!ak['width']) return;
          var al = Math['min'](window['devicePixelRatio'] || 0x1, 0x2),
            am = Math['round'](ak['width'] * al),
            an = Math['round'](ak['height'] * al);
          M['width'] = am, M['height'] = an, a4 = ak['width'], a0 = Math['max'](0x10, ak['width'] * 0.075) * al;
          var ao = new Path2D();
          ao['addPath'](new Path2D(S), new DOMMatrix()['scale'](am / 0x64, an / 0x5a)), R['save'](), R['clip'](ao);
          var ap = R['createRadialGradient'](am * 0.42, an * 0.3, 0x0, am * 0.5, an * 0.45, am * 0.7);
          ap['addColorStop'](0x0, '#b7c3a1'), ap['addColorStop'](0.35, '#8d9c76'), ap['addColorStop'](0.75, '#64744f'), ap['addColorStop'](0x1, '#4a5938'), R['fillStyle'] = ap, R['fillRect'](0x0, 0x0, am, an);
          var aq = Math['round'](am * an / 0x5a);
          for (var ar = 0x0; ar < aq; ar++) {
            var as = Math['random']();
            R['fillStyle'] = as < 0.55 ? 'rgba(255, 249, 230, ' + (0.25 + Math['random']() * 0.6) + ')' : as < 0.8 ? 'rgba(226, 200, 140, ' + (0.4 + Math['random']() * 0.5) + ')' : 'rgba(36, 44, 26, ' + (0.15 + Math['random']() * 0.3) + ')';
            var at = (0.5 + Math['random']() * 1.3) * al;
            R['fillRect'](Math['random']() * am, Math['random']() * an, at, at);
          }
          R['fillStyle'] = 'rgba(255, 250, 235, .95)';
          for (var au = 0x0; au < 0x1a; au++) {
            var av = Math['random']() * am,
              aw = Math['random']() * an,
              ax = (0x2 + Math['random']() * 0x4) * al;
            R['fillRect'](av - ax, aw - al * 0.4, ax * 0x2, al * 0.8), R['fillRect'](av - al * 0.4, aw - ax, al * 0.8, ax * 0x2);
          }
          R['restore']();
          var ay = R['getImageData'](0x0, 0x0, am, an)['data'];
          a1 = [];
          for (var az = 0x3; az < ay['length']; az += 0x4 * V) {
            if (ay[az] > 0x0) a1['push'](az);
          }
        }

        function a6() {
          var ak = R['getImageData'](0x0, 0x0, M['width'], M['height'])['data'],
            al = 0x0;
          for (var am = 0x0; am < a1['length']; am++) {
            if (ak[a1[am]] === 0x0) al++;
          }
          return al / a1['length'];
        }

        function a7(ak, al, am) {
          return {
            'x': (ak['clientX'] - al['left']) * am,
            'y': (ak['clientY'] - al['top']) * am
          };
        }

        function a8(ak) {
          var al = ak['getCoalescedEvents'] ? ak['getCoalescedEvents']() : [];
          if (!al['length']) al = [ak];
          var am = M['getBoundingClientRect'](),
            an = M['width'] / am['width'];
          R['globalCompositeOperation'] = 'destination-out', R['lineCap'] = 'round', R['lineJoin'] = 'round', R['lineWidth'] = a0 * 0x2, R['beginPath'](), al['forEach'](function(ap) {
            var aq = a7(ap, am, an);
            if (!Z) Z = aq;
            R['moveTo'](Z['x'], Z['y']), R['lineTo'](aq['x'] + 0.01, aq['y']), Z = aq;
          }), R['stroke'](), R['globalCompositeOperation'] = 'source-over';
          var ao = performance['now']();
          if (ao - a2 > 0x78) {
            a2 = ao;
            if (a6() >= T) ad();
          }
        }

        function a9() {
          clearTimeout(a3);
          if (W) return;
          a3 = setTimeout(function() {
            N['removeAttribute']('hidden');
          }, X ? U : 0x258);
        }

        function aa() {
          clearTimeout(a3), N['setAttribute']('hidden', '');
        }

        function ab(ak) {
          P['classList']['add']('is-changing'), setTimeout(function() {
            P['textContent'] = ak, P['classList']['remove']('is-changing');
          }, 0x190);
        }

        function ac() {
          if (i) return;
          var ak = ['#a8615f', '#c3a165', '#55653f', '#e2b3a8', '#8e9c7b'],
            al = L['offsetWidth'];
          for (var am = 0x0; am < 0x10; am++) {
            var an = am / 0x10 * Math['PI'] * 0x2 + Math['random']() * 0.4,
              ao = al * (0.35 + Math['random']() * 0.3),
              ap = document['createElementNS']('http://www.w3.org/2000/svg', 'svg');
            ap['setAttribute']('viewBox', '0 0 100 90');
            var aq = document['createElementNS']('http://www.w3.org/2000/svg', 'use');
            aq['setAttribute']('href', '#heart'), ap['appendChild'](aq), ap['style']['setProperty']('--s', Math['round'](al * (0.04 + Math['random']() * 0.05)) + 'px'), ap['style']['setProperty']('--c', ak[am % ak['length']]), ap['style']['setProperty']('--dx', Math['round'](Math['cos'](an) * ao) + 'px'), ap['style']['setProperty']('--dy', Math['round'](Math['sin'](an) * ao * 0.8 - al * 0.1) + 'px'), ap['style']['setProperty']('--r', Math['round'](Math['random']() * 0x3c - 0x1e) + 'deg'), ap['style']['setProperty']('--w', Math['round'](Math['random']() * 0xb4) + 'ms'), O['appendChild'](ap);
          }
          setTimeout(function() {
            O['textContent'] = '';
          }, 0x7d0);
        }

        function ad() {
          if (W) return;
          W = !![], Y = ![], aa(), L['classList']['add']('is-revealed'), K['classList']['add']('is-revealed'), L['removeAttribute']('role'), L['removeAttribute']('tabindex'), L['setAttribute']('aria-label', 'The wedding date'), ab('We can’t wait to celebrate with you'), ac(), setTimeout(function() {
            M['width'] = M['height'] = 0x0, M['remove']();
          }, 0x3e8);
        }
        M['addEventListener']('pointerdown', function(ak) {
          if (W || !a1) return;
          ak['preventDefault'](), Y = !![], X = !![], Z = null, aa();
          try {
            M['setPointerCapture'](ak['pointerId']);
          } catch (al) {}
          a8(ak);
        }), M['addEventListener']('pointermove', function(ak) {
          if (Y && !W) a8(ak);
        });

        function ae() {
          if (!Y) return;
          Y = ![], Z = null;
          if (a6() >= T) ad();
          else a9();
        }
        M['addEventListener']('pointerup', ae), M['addEventListener']('pointercancel', ae), L['addEventListener']('keydown', function(ak) {
          if (W || ak['key'] !== 'Enter' && ak['key'] !== ' ') return;
          ak['preventDefault'](), ad();
        });
        'IntersectionObserver' in window ? v(function() {
          var ak = new IntersectionObserver(function(al) {
            if (!al[0x0]['isIntersecting']) return;
            ak['disconnect'](), a5();
          }, {
            'rootMargin': '200% 0px'
          });
          ak['observe'](L);
        }) : a5();
        window['addEventListener']('resize', function() {
          if (!a1 || X || W) return;
          if (Math['abs'](M['getBoundingClientRect']()['width'] - a4) > 0x1) a5();
        });
        if ('IntersectionObserver' in window) {
          var af = new IntersectionObserver(function(ak) {
            if (!ak[0x0]['isIntersecting']) return;
            af['disconnect'](), a9();
          }, {
            'threshold': 0.5
          });
          af['observe'](L);
        } else a9();

        function ag(ak) {
          return new Date(ak)['toISOString']()['replace'](/[-:]/g, '')['replace'](/\.\d{3}/, '');
        }

        function ah(ak) {
          return ak['replace'](/\\/g, '\\\\')['replace'](/([,;])/g, '\\$1');
        }
        var ai = Q['dataset'],
          aj = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Jaimin.web//Invitation//EN', 'BEGIN:VEVENT', 'UID:' + ag(ai['start']) + '-' + ai['title']['replace'](/\W+/g, '')['toLowerCase']() + '@jaimin.web', 'DTSTAMP:' + ag(new Date()['toISOString']()), 'DTSTART:' + ag(ai['start']), 'DTEND:' + ag(ai['end']), 'SUMMARY:' + ah(ai['title']), 'LOCATION:' + ah(ai['location']), 'END:VEVENT', 'END:VCALENDAR']['join']('\x0d\x0a');
        Q['href'] = 'data:text/calendar;charset=utf-8,' + encodeURIComponent(aj);
      }(),
      // Ceremony cards, schedule data, and animations.
      function K() {
        var L = document['querySelector']('.functions');
        if (!L) return;
        var M = L['querySelector']('.functions__list'),
          N = L['querySelector']('.functions__string'),
          O;
        try {
          O = JSON['parse'](L['querySelector']('.functions-config')['textContent']);
        } catch (a8) {
          return;
        }
        var P = 'http://www.w3.org/2000/svg',
          Q = {
            'date': '<rect x=\"3\" y=\"4.5\" width=\"18\" height=\"16.5\" rx=\"2.5\"/><path d=\"M3 9.5h18M8 2.5v4M16 2.5v4\"/>',
            'time': '<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 7v5l3 2\"/>',
            'venue': '<path d=\"M20 10c0 4.99-5.54 10.19-7.4 11.8a1 1 0 0 1-1.2 0C9.54 20.19 4 14.99 4 10a8 8 0 0 1 16 0\"/><circle cx=\"12\" cy=\"10\" r=\"3\"/>',
            'dress': '<path d=\"M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23Z\"/>',
            'map': '<path d=\"M9 4 3 6.5v13.5l6-2.5 6 2.5 6-2.5V4l-6 2.5L9 4Z\"/><path d=\"M9 4v13.5M15 6.5V20\"/>'
          };

        function R(a9) {
          var aa = document['createElementNS'](P, 'svg');
          return aa['setAttribute']('viewBox', '0 0 24 24'), aa['setAttribute']('class', 'fn-icon'), aa['setAttribute']('aria-hidden', 'true'), aa['innerHTML'] = Q[a9], aa;
        }
        var S = new Intl['DateTimeFormat']('en-GB', {
            'timeZone': 'Asia/Kolkata',
            'weekday': 'long',
            'day': 'numeric',
            'month': 'long',
            'year': 'numeric'
          }),
          T = new Intl['DateTimeFormat']('en-US', {
            'timeZone': 'Asia/Kolkata',
            'hour': 'numeric',
            'minute': '2-digit',
            'hour12': !![]
          });

        function U(a9) {
          var aa = S['formatToParts'](a9)['reduce'](function(ab, ac) {
            return ab[ac['type']] = ac['value'], ab;
          }, {});
          return {
            'weekday': aa['weekday']['toUpperCase'](),
            'date': ('00 ' + aa['month'] + ' ' + aa['year'])['toUpperCase']()
          };
        }

        function V(a9) {
          return T['format'](a9)['replace'](/\s/g, ' ')['toUpperCase']() + ' onwards';
        }

        function W(a9) {
          return a9['mapUrl'] || 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(a9['venueName'] + ', ' + a9['venueAddress']);
        }

        function X(a9, aa, ab, ac) {
          var ad = o('a', 'fn-btn ' + a9);
          return ad['href'] = ac, ad['target'] = '_blank', ad['rel'] = 'noopener', ad['append'](R(ab), document['createTextNode'](aa)), ad;
        }

        function Y(a9, aa) {
          var ab = new Date(a9['start']),
            ac = 'fn-' + a9['id'] + '-name',
            ad = o('article', 'fn-card');
          ad['style']['setProperty']('--accent', a9['accent']), ad['setAttribute']('aria-labelledby', ac);
          var ae = o('span', 'fn-card__ring');
          ae['setAttribute']('aria-hidden', 'true');
          var af = o('div', 'fn-card__art'),
            ag = o('img');
          ag['src'] = a9['image'], ag['width'] = 0x280, ag['height'] = 0x280, ag['loading'] = 'lazy', ag['decoding'] = 'async', ag['alt'] = a9['name'] + ' ceremony illustration', af['appendChild'](ag);
          var ah = o('div', 'fn-card__body'),
            ai = o('h3', 'fn-card__name', a9['name']);
          ai['id'] = ac, ah['appendChild'](ai);
          if (a9['subtitle']) ah['appendChild'](o('p', 'fn-card__subtitle', a9['subtitle']));
          var aj = o('span', 'fn-card__divider');
          aj['setAttribute']('aria-hidden', 'true'), ah['appendChild'](aj);
          var ak = U(ab),
            al = o('p', 'fn-card__line fn-card__date'),
            am = o('time');
          am['dateTime'] = a9['start'], am['append'](o('span', 'fn-card__weekday', ak['weekday']), R('date'), document['createTextNode'](ak['date'])), al['appendChild'](am), ah['appendChild'](al);
          var an = o('p', 'fn-card__line fn-card__time');
          an['append'](R('time'), document['createTextNode'](V(ab))), ah['appendChild'](an);
          var ao = o('div', 'fn-card__venue'),
            ap = o('p', 'fn-card__line fn-card__venue-name');
          ap['append'](R('venue'), document['createTextNode'](a9['venueName'])), ao['append'](ap, o('p', 'fn-card__address', a9['venueAddress'])), ah['appendChild'](ao);
          if (a9['dressCode'] && a9['dressCode']['text']) {
            var aq = o('div', 'fn-card__dress'),
              ar = o('p', 'fn-card__line fn-card__label');
            ar['append'](R('dress'), document['createTextNode']('Dress code')), aq['append'](ar, o('p', 'fn-card__dress-text', a9['dressCode']['text'])), ah['appendChild'](aq);
          }
          var as = o('div', 'fn-card__actions');
          as['appendChild'](X('fn-btn--map', 'View on Map', 'map', W(a9))), ah['appendChild'](as), Array['prototype']['forEach']['call'](ah['children'], function(at, au) {
            at['style']['setProperty']('--k', au);
          }), ad['append'](ae, af, ah);
          if (a9['butterfly']) ad['appendChild'](p(a9['butterfly'], 'bf-flight--' + (aa % 0x2 ? 'right' : 'left'))['el']);
          return ad;
        }
        var Z = (O['functions'] || [])['map'](Y);
        Z['forEach'](function(a9) {
          M['appendChild'](a9);
        }), a0(Z);

        function a0(a9) {
          var aa = 0x258,
            ab = 0x898,
            ac = [];
          a9['forEach'](function(aj) {
            var ak = aj['querySelector']('.bf-flight');
            if (ak) ac['push']({
              'card': aj,
              'bird': ak,
              'tilt': ak['querySelector']('.bf-tilt'),
              'wing': ak['querySelector']('.bf-wing--left'),
              'perched': ![],
              'visible': ![],
              'timer': 0x0
            });
          });
          if (!ac['length']) return;
          if (i || !('IntersectionObserver' in window) || !Element['prototype']['animate']) {
            ac['forEach'](function(aj) {
              aj['bird']['classList']['add']('is-perched');
            });
            return;
          }
          var ad = 0x0;

          function ae(aj, ak) {
            clearTimeout(aj['timer']);
            if (!aj['perched'] || !aj['visible']) return;
            aj['timer'] = setTimeout(function() {
              if (!aj['visible']) return;
              var al = performance['now']();
              if (al - ad < 0x2bc) {
                ae(aj, 0x2bc + Math['random']() * 0x384);
                return;
              }
              ad = al, aj['bird']['classList']['add']('is-flutter');
            }, ak || 0xbb8 + Math['random']() * 0x7d0);
          }
          ac['forEach'](function(aj) {
            aj['wing']['addEventListener']('animationend', function() {
              aj['bird']['classList']['remove']('is-landing', 'is-flutter'), ae(aj);
            });
          });

          function af(aj) {
            aj['bird']['classList']['remove']('is-flying', 'is-slowing'), aj['bird']['classList']['add']('is-perched', 'is-landing'), aj['perched'] = !![], aj['bird']['animate']([{
              'translate': '0 0'
            }, {
              'translate': '0 3px',
              'offset': 0.35
            }, {
              'translate': '0 -1px',
              'offset': 0.7
            }, {
              'translate': '0 0'
            }], {
              'duration': 0x208,
              'easing': 'ease-out'
            });
          }

          function ag(aj) {
            var ak = aj['bird']['getBoundingClientRect'](),
              al = aj['bird']['classList']['contains']('bf-flight--left'),
              am = al ? 0x1 : -0x1,
              an = document['documentElement']['clientWidth'],
              ao = al ? -(ak['right'] + 0x10) : an - ak['left'] + 0x10,
              ap = -0x78,
              aq = parseFloat(getComputedStyle(aj['bird'])['getPropertyValue']('--bf-r')) || 0x0;

            function ar(aG) {
              return {
                'x': ao * (0x1 - aG),
                'y': ap * Math['pow'](0x1 - aG, 1.5) + 0x10 * Math['sin'](aG * Math['PI'] * 0x3) * (0x1 - aG)
              };
            }
            var as = [],
              au = [],
              av = 0x28;
            for (var aw = 0x0; aw <= av; aw++) {
              var ax = aw / av,
                ay = ar(ax),
                az = ar(Math['max'](0x0, ax - 0.01)),
                aA = ar(Math['min'](0x1, ax + 0.01)),
                aB = Math['atan2'](aA['y'] - az['y'], Math['abs'](aA['x'] - az['x'])) * 0xb4 / Math['PI'],
                aC = am * (0x16 + 0.35 * Math['max'](-0x28, Math['min'](0x28, aB))),
                aD = Math['max'](0x0, Math['min'](0x1, (ax - 0.72) / 0.28)),
                aE = aD * aD * (0x3 - 0x2 * aD);
              as['push']({
                'offset': ax,
                'translate': ay['x']['toFixed'](0x1) + 'px ' + ay['y']['toFixed'](0x1) + 'px'
              }), au['push']({
                'offset': ax,
                'rotate': (aC * (0x1 - aE) + aq * aE)['toFixed'](0x2) + 'deg'
              });
            }
            aj['bird']['classList']['add']('is-flying'), setTimeout(function() {
              aj['bird']['classList']['add']('is-slowing');
            }, ab * 0.7);
            var aF = {
              'duration': ab,
              'easing': 'cubic-bezier(.25, .7, .35, 1)'
            };
            aj['tilt']['animate'](au, aF), aj['bird']['animate'](as, aF)['addEventListener']('finish', function() {
              af(aj);
            });
          }
          var ah = new IntersectionObserver(function(aj) {
              aj['forEach'](function(ak) {
                if (!ak['isIntersecting']) return;
                ah['unobserve'](ak['target']);
                var al = ac['filter'](function(am) {
                  return am['card'] === ak['target'];
                })[0x0];
                setTimeout(function() {
                  ag(al);
                }, aa);
              });
            }, {
              'threshold': 0.35
            }),
            ai = new IntersectionObserver(function(aj) {
              aj['forEach'](function(ak) {
                var al = ac['filter'](function(am) {
                  return am['card'] === ak['target'];
                })[0x0];
                al['visible'] = ak['isIntersecting'];
                if (al['visible']) ae(al);
                else clearTimeout(al['timer']);
              });
            });
          ac['forEach'](function(aj) {
            ah['observe'](aj['card']), ai['observe'](aj['card']);
          });
        }

        function a1(a9) {
          if (i) return;
          var aa = [];
          for (var ab = 0x0; ab < 0x7; ab++) {
            var ac = o('i', 'fn-petal');
            ac['style']['setProperty']('--x', 0xe + Math['random']() * 0x48 + '%'), ac['style']['setProperty']('--dx', Math['round'](Math['random']() * 0x3c - 0x1e) + 'px'), ac['style']['setProperty']('--dy', Math['round'](0xa0 + Math['random']() * 0xa0) + 'px'), ac['style']['setProperty']('--r', Math['round'](Math['random']() * 0x168 - 0xb4) + 'deg'), ac['style']['setProperty']('--t', 2.2 + Math['random']() + 's'), ac['style']['setProperty']('--w', Math['round'](0x96 + Math['random']() * 0x258) + 'ms'), a9['appendChild'](ac), aa['push'](ac);
          }
          setTimeout(function() {
            aa['forEach'](function(ad) {
              ad['remove']();
            });
          }, 0x1068);
        }
        if ('IntersectionObserver' in window) {
          var a2 = new IntersectionObserver(function(a9) {
            a9['forEach'](function(aa) {
              if (!aa['isIntersecting']) return;
              a2['unobserve'](aa['target']), aa['target']['classList']['add']('is-in'), a1(aa['target']);
            });
          }, {
            'threshold': 0.25
          });
          Z['forEach'](function(a9) {
            a2['observe'](a9);
          });
        } else Z['forEach'](function(a9) {
          a9['classList']['add']('is-in');
        });
        if (i) {
          N['style']['setProperty']('--p', 0x1);
          return;
        }
        var a3 = ![];

        function a4() {
          a3 = ![];
          var a9 = M['getBoundingClientRect'](),
            aa = window['innerHeight'] * 0.75 - a9['top'],
            ab = Math['max'](0x0, Math['min'](0x1, aa / a9['height']));
          N['style']['setProperty']('--p', ab['toFixed'](0x4));
        }

        function a5() {
          if (a3) return;
          a3 = !![], requestAnimationFrame(a4);
        }
        var a6 = ![];

        function a7(a9) {
          if (a9 === a6) return;
          a6 = a9, a9 ? (window['addEventListener']('scroll', a5, {
            'passive': !![]
          }), window['addEventListener']('resize', a5, {
            'passive': !![]
          }), a5()) : (window['removeEventListener']('scroll', a5), window['removeEventListener']('resize', a5), a4());
        }
        'IntersectionObserver' in window ? new IntersectionObserver(function(a9) {
          a7(a9[0x0]['isIntersecting']);
        }, {
          'rootMargin': '200px 0px'
        })['observe'](L) : N['style']['setProperty']('--p', 0x1);
      }(),
      // Live countdown to the wedding.
      function L() {
        var M = document['querySelector']('.countdown');
        if (!M) return;
        var N = new Date(M['dataset']['target'])['getTime']();
        if (isNaN(N)) return;
        var O = {};
        M['querySelectorAll']('[data-unit]')['forEach'](function(Y) {
          O[Y['dataset']['unit']] = Y;
        });
        var P = M['querySelector']('.countdown__note'),
          Q = M['querySelector']('[role=\"timer\"]'),
          R = 0x0,
          S = ![];

        function T(Y) {
          return Y < 0xa ? '0' + Y : String(Y);
        }

        function U(Y, Z) {
          var a0 = O[Y];
          if (!a0 || a0['textContent'] === Z) return;
          a0['textContent'] = Z;
          if (i) return;
          a0['classList']['remove']('is-tick'), void a0['offsetWidth'], a0['classList']['add']('is-tick');
        }

        function V() {
          var Y = Math['max'](0x0, N - Date['now']()),
            Z = Math['floor'](Y / 0x3e8),
            a0 = Math['floor'](Z / 0x15180),
            a1 = Math['floor'](Z % 0x15180 / 0xe10),
            a2 = Math['floor'](Z % 0xe10 / 0x3c),
            a3 = Z % 0x3c;
          U('days', T(a0)), U('hours', T(a1)), U('minutes', T(a2)), U('seconds', T(a3)), Q['setAttribute']('aria-label', a0 + ' days, ' + a1 + ' hours, ' + a2 + ' minutes and ' + a3 + ' seconds to go');
          if (Y === 0x0 && !S) {
            S = !![], X();
            if (M['dataset']['done']) P['textContent'] = M['dataset']['done'];
          }
        }

        function W() {
          if (R || S) return;
          V(), R = setTimeout(function Y() {
            V();
            if (!S) R = setTimeout(Y, 0x3e8 - Date['now']() % 0x3e8);
          }, 0x3e8 - Date['now']() % 0x3e8);
        }

        function X() {
          clearTimeout(R), R = 0x0;
        }
        V(), 'IntersectionObserver' in window ? new IntersectionObserver(function(Y) {
          if (Y[0x0]['isIntersecting']) W();
          else X();
        })['observe'](M) : W();
      }(),
      // Photo gallery, navigation, and full-screen viewer.
      function M() {
        var N = document['querySelector']('.gallery');
        if (!N) return;
        var O = N['querySelector']('.album'),
          P;
        try {
          P = JSON['parse'](N['querySelector']('.gallery-config')['textContent']);
        } catch (aO) {
          return;
        }
        var Q = (P['photos'] || [])['filter'](function(aP) {
          return aP && aP['src'];
        });
        if (!O || !Q['length']) return;
        var R = 'assets/media/gallery-frames/',
          S = 'assets/media/gallery-frames/gallery-bleed.webp',
          T = ![],
          U = 0x1388,
          V = 0x1f40,
          W = '<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M6 6l12 12M18 6 6 18\"/></svg>',
          X = '<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M15 5l-7 7 7 7\"/></svg>',
          Y = '<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M9 5l7 7-7 7\"/></svg>';

        function Z(aP, aQ, aR) {
          var aS = o('button', aP);
          return aS['type'] = 'button', aS['setAttribute']('aria-label', aQ), aS['innerHTML'] = aR, aS;
        }

        function a0(aP, aQ, aR, aS) {
          var aT = o('img', aQ);
          return aT['src'] = R + aP, aT['width'] = aR, aT['height'] = aS, aT['alt'] = '', aT['setAttribute']('aria-hidden', 'true'), aT['draggable'] = ![], aT['decoding'] = 'async', aT['loading'] = 'lazy', aT;
        }

        function a1(aP) {
          return aP['alt'] || aP['caption'] || 'Photo of the couple';
        }

        function a2(aP, aQ, aR, aS) {
          var aT = o('img', aR);
          aT['src'] = aQ, aT['alt'] = aQ === aP['src'] ? a1(aP) : '', aT['draggable'] = ![], aT['decoding'] = 'async';
          if (!aS) aT['loading'] = 'lazy';
          return aT['style']['objectPosition'] = aP['focus'] || '50% 30%', aT;
        }

        function a3(aP) {
          return (aP + Q['length']) % Q['length'];
        }

        function a4(aP) {
          new Image()['src'] = Q[a3(aP)]['src'];
        }
        var a5 = o('div', 'album__viewer reveal'),
          a6 = o('div', 'album__stage'),
          a7 = o('div', 'album__window');
        a6['tabIndex'] = 0x0, a6['setAttribute']('role', 'button'), a6['setAttribute']('aria-haspopup', 'dialog'), a7['appendChild'](a2(Q[0x0], Q[0x0]['src'], 'album__photo')), a6['append'](a7, a0('gallery-frame-rect.webp', 'album__art', 0x384, 0x49c)), a5['appendChild'](a6);
        var a8 = o('p', 'album__caption');
        a8['setAttribute']('aria-live', 'polite'), a8['append'](o('span', 'is-on', Q[0x0]['caption'] || ''), o('span'));
        var a9 = o('div', 'album__dots');
        a9['setAttribute']('aria-label', 'Choose a photo');
        var aa = o('div', 'album__thumbs');
        aa['setAttribute']('aria-label', 'All photos'), Q['forEach'](function(aP, aQ) {
          var aR = o('button', 'album__dot');
          aR['type'] = 'button', aR['setAttribute']('aria-label', 'Photo ' + (aQ + 0x1) + ' of ' + Q['length']), aR['appendChild'](o('i')), aR['addEventListener']('click', function() {
            ap(), am(aQ);
          }), a9['appendChild'](aR);
          var aS = o('button', 'thumb');
          aS['type'] = 'button', aS['setAttribute']('aria-label', 'Show photo ' + (aQ + 0x1) + (aP['caption'] ? ': ' + aP['caption'] : ''));
          var aT = o('span', 'thumb__window');
          aT['appendChild'](a2(aP, aP['src'])), aS['append'](aT, a0('gallery-frame-arch.webp', 'thumb__art', 0x10e, 0x17d)), aS['addEventListener']('click', function() {
            ap(), am(aQ);
          }), aa['appendChild'](aS);
        }), O['append'](a5, a8);
        if (Q['length'] > 0x1) {
          var ab = Z('album__arrow album__arrow--prev', 'Previous photo', X),
            ac = Z('album__arrow album__arrow--next', 'Next photo', Y);
          ab['addEventListener']('click', function() {
            aq(-0x1);
          }), ac['addEventListener']('click', function() {
            aq(0x1);
          }), a5['append'](ab, ac), O['append'](a9, aa);
        }
        if ('IntersectionObserver' in window) {
          var ad = new IntersectionObserver(function(aP) {
            if (!aP[0x0]['isIntersecting']) return;
            a5['classList']['add']('is-visible'), ad['disconnect']();
          }, {
            'rootMargin': '0px 0px -12% 0px'
          });
          ad['observe'](a5);
        } else a5['classList']['add']('is-visible');
        var ae = 0x0,
          af = ![],
          ag = ![],
          ah = 0x0,
          ai = 0x0,
          aj = 0x0;

        function ak() {
          var aP = Q[ae];
          a6['setAttribute']('aria-label', 'Photo ' + (ae + 0x1) + ' of ' + Q['length'] + (aP['caption'] ? ': ' + aP['caption'] : '') + '. Open full screen'), Array['prototype']['forEach']['call'](a9['children'], function(aQ, aR) {
            aQ['classList']['toggle']('is-on', aR === ae);
            if (aR === ae) aQ['setAttribute']('aria-current', 'true');
            else aQ['removeAttribute']('aria-current');
          }), Array['prototype']['forEach']['call'](aa['children'], function(aQ, aR) {
            aQ['classList']['toggle']('is-on', aR === ae);
            if (aR === ae) aQ['setAttribute']('aria-current', 'true');
            else aQ['removeAttribute']('aria-current');
          });
        }

        function al() {
          var aP = a7['querySelectorAll']('.album__photo'),
            aQ = aP[aP['length'] - 0x1];
          for (var aR = 0x0; aR < aP['length'] - 0x1; aR++) aP[aR]['remove']();
          aQ['classList']['remove']('is-entering', 'is-bleeding', 'is-fading');
        }

        function am(aP, aQ) {
          aP = a3(aP);
          if (aP === ae) return;
          ae = aP;
          var aR = Q[aP];
          al();
          var aS = a2(aR, aR['src'], 'album__photo' + (aQ ? '' : ' is-entering'), !![]);
          a7['appendChild'](aS);
          if (aQ) al();
          else {
            aS['addEventListener']('animationend', function() {
              if (aS === a7['lastElementChild']) al();
            });
            var aT = aS['decode'] ? aS['decode']() : Promise['resolve']();
            aT['catch'](function() {})['then'](function() {
              if (aS === a7['lastElementChild']) aS['classList']['add'](i ? 'is-fading' : 'is-bleeding');
            });
          }
          var aU = a8['children'],
            aV = aU[0x0]['classList']['contains']('is-on') ? aU[0x1] : aU[0x0];
          aV['textContent'] = aR['caption'] || '', aU[0x0]['classList']['toggle']('is-on'), aU[0x1]['classList']['toggle']('is-on');
          var aW = aa['children'][aP];
          aW && aa['scrollWidth'] > aa['clientWidth'] && aa['scrollTo']({
            'left': aW['offsetLeft'] - (aa['clientWidth'] - aW['offsetWidth']) / 0x2,
            'behavior': i ? 'auto' : 'smooth'
          });
          ak(), a4(aP + 0x1), a4(aP - 0x1);
          if (N['classList']['contains']('is-playing')) an();
        }

        function an() {
          clearTimeout(ah), N['classList']['remove']('is-playing');
          if (i || Q['length'] < 0x2 || !af || ag || aB) return;
          void a9['offsetWidth'], N['classList']['add']('is-playing'), ah = setTimeout(function() {
            am(ae + 0x1);
          }, U);
        }

        function ao() {
          clearTimeout(ah), clearTimeout(ai), N['classList']['remove']('is-playing');
        }

        function ap() {
          aj = Date['now'](), ao(), ai = setTimeout(an, V);
        }

        function aq(aP) {
          ap(), am(ae + aP);
        }
        aa['addEventListener']('pointerdown', ap), aa['addEventListener']('wheel', ap, {
          'passive': !![]
        }), a5['addEventListener']('mouseenter', function() {
          ag = !![], ao();
        }), a5['addEventListener']('mouseleave', function() {
          ag = ![], ap();
        }), O['addEventListener']('keydown', function(aP) {
          if (aP['key'] === 'ArrowLeft') aP['preventDefault'](), aq(-0x1);
          else aP['key'] === 'ArrowRight' && (aP['preventDefault'](), aq(0x1));
        }), a6['addEventListener']('keydown', function(aP) {
          (aP['key'] === 'Enter' || aP['key'] === ' ') && (aP['preventDefault'](), aL(ae, a6));
        });
        var ar = null;
        a6['addEventListener']('pointerdown', function(aP) {
          if (aP['button']) return;
          ar = {
            'x': aP['clientX'],
            'y': aP['clientY']
          };
        }), a6['addEventListener']('pointercancel', function() {
          ar = null;
        }), a6['addEventListener']('pointerup', function(aP) {
          if (!ar) return;
          var aQ = aP['clientX'] - ar['x'],
            aR = aP['clientY'] - ar['y'];
          ar = null;
          if (Q['length'] > 0x1 && Math['abs'](aQ) > 0x28 && Math['abs'](aQ) > Math['abs'](aR) * 1.2) aq(aQ < 0x0 ? 0x1 : -0x1);
          else {
            if (Math['abs'](aQ) < 0xa && Math['abs'](aR) < 0xa) aL(ae, a6);
          }
        });
        'IntersectionObserver' in window && new IntersectionObserver(function(aP) {
          af = aP[0x0]['isIntersecting'];
          if (af) {
            !T && (T = !![], new Image()['src'] = S);
            a4(ae + 0x1);
            if (Date['now']() - aj >= V) an();
          } else clearTimeout(ah), N['classList']['remove']('is-playing');
        }, {
          'threshold': 0.6
        })['observe'](a6);
        ak();
        var as = null,
          at, au, av, aw, ax, ay, az = [],
          aA = 0x0,
          aB = ![],
          aC = null,
          aD = 0x0,
          aE = {
            's': 0x1,
            'x': 0x0,
            'y': 0x0
          };

        function aF() {
          as = o('div', 'viewer'), as['setAttribute']('role', 'dialog'), as['setAttribute']('aria-modal', 'true'), as['setAttribute']('aria-label', 'Our moments: photos'), as['hidden'] = !![], au = o('p', 'viewer__count'), au['setAttribute']('aria-live', 'polite'), av = Z('viewer__close', 'Close', W), aw = Z('viewer__nav viewer__nav--prev', 'Previous photo', X), ax = Z('viewer__nav viewer__nav--next', 'Next photo', Y), ay = o('div', 'viewer__stage'), at = o('div', 'viewer__track'), Q['forEach'](function(aP) {
            var aQ = o('figure', 'viewer__slide'),
              aR = o('img', 'viewer__img');
            aR['alt'] = a1(aP), aR['decoding'] = 'async', aR['draggable'] = ![], aR['dataset']['src'] = aP['src'], aQ['appendChild'](aR);
            if (aP['caption']) aQ['appendChild'](o('figcaption', 'viewer__caption', aP['caption']));
            at['appendChild'](aQ), az['push'](aR);
          }), ay['appendChild'](at), as['append'](ay, au, aw, ax, av), document['body']['appendChild'](as), av['addEventListener']('click', aN), aw['addEventListener']('click', function() {
            aI(aA - 0x1);
          }), ax['addEventListener']('click', function() {
            aI(aA + 0x1);
          }), aJ();
        }

        function aG(aP, aQ, aR, aS) {
          aS = aS || az[aA];
          var aT = aS['offsetWidth'],
            aU = aS['offsetHeight'];
          aE['s'] = aP, aE['x'] = Math['max'](-(aP - 0x1) * aT / 0x2, Math['min']((aP - 0x1) * aT / 0x2, aQ)), aE['y'] = Math['max'](-(aP - 0x1) * aU / 0x2, Math['min']((aP - 0x1) * aU / 0x2, aR)), aS['style']['transform'] = aP === 0x1 ? '' : 'translate(' + aE['x'] + 'px, ' + aE['y'] + 'px) scale(' + aP + ')';
        }

        function aH(aP, aQ, aR, aS) {
          var aT = az[aA],
            aU = aT['getBoundingClientRect'](),
            aV = aU['left'] + aU['width'] / 0x2 - aE['x'],
            aW = aU['top'] + aU['height'] / 0x2 - aE['y'];
          aS = aS || aE;
          var aX = (aQ - aV - aS['x']) / aS['s'],
            aY = (aR - aW - aS['y']) / aS['s'];
          aG(aP, aQ - aV - aP * aX, aR - aW - aP * aY);
        }

        function aI(aP, aQ) {
          aP = Math['max'](0x0, Math['min'](az['length'] - 0x1, aP));
          if (aE['s'] !== 0x1) aG(0x1, 0x0, 0x0);
          aA = aP, [aP - 0x1, aP, aP + 0x1]['forEach'](function(aR) {
            var aS = az[aR];
            aS && aS['dataset']['src'] && (aS['src'] = aS['dataset']['src'], aS['removeAttribute']('data-src'));
          }), at['style']['transition'] = aQ ? 'none' : '', at['style']['transform'] = 'translateX(' + -0x64 * aP + '%)', au['textContent'] = aP + 0x1 + ' / ' + az['length'], aw['disabled'] = aP === 0x0, ax['disabled'] = aP === az['length'] - 0x1;
        }

        function aJ() {
          var aP = {},
            aQ = 0x0,
            aR = null,
            aS = null,
            aT = 0x0;

          function aU() {
            return Object['keys'](aP)['map'](function(aY) {
              return aP[aY];
            });
          }

          function aV(aY, aZ) {
            return Math['hypot'](aY['x'] - aZ['x'], aY['y'] - aZ['y']) || 0x1;
          }

          function aW(aY) {
            aR = {
              'x': aY['x'],
              'y': aY['y'],
              'zx': aE['x'],
              'zy': aE['y'],
              'moved': ![]
            };
          }
          ay['addEventListener']('pointerdown', function(aY) {
            if (aY['button'] > 0x0) return;
            try {
              ay['setPointerCapture'](aY['pointerId']);
            } catch (b0) {}
            aP[aY['pointerId']] = {
              'x': aY['clientX'],
              'y': aY['clientY']
            }, aQ = aU()['length'], at['style']['transition'] = 'none', az[aA]['classList']['add']('is-held');
            if (aQ === 0x1) aW(aP[aY['pointerId']]);
            else {
              if (aQ === 0x2) {
                var aZ = aU();
                aS = {
                  'd': aV(aZ[0x0], aZ[0x1]),
                  'from': {
                    's': aE['s'],
                    'x': aE['x'],
                    'y': aE['y']
                  },
                  'mx': (aZ[0x0]['x'] + aZ[0x1]['x']) / 0x2,
                  'my': (aZ[0x0]['y'] + aZ[0x1]['y']) / 0x2
                };
                if (aR) aR['moved'] = !![];
              }
            }
          }), ay['addEventListener']('pointermove', function(aY) {
            if (!aP[aY['pointerId']]) return;
            aP[aY['pointerId']] = {
              'x': aY['clientX'],
              'y': aY['clientY']
            };
            if (aS && aQ >= 0x2) {
              var aZ = aU(),
                b0 = Math['max'](0x1, Math['min'](0x4, aS['from']['s'] * aV(aZ[0x0], aZ[0x1]) / aS['d']));
              aH(b0, aS['mx'], aS['my'], aS['from']);
              return;
            }
            if (!aR) return;
            var b1 = aY['clientX'] - aR['x'],
              b2 = aY['clientY'] - aR['y'];
            if (Math['abs'](b1) > 0x6 || Math['abs'](b2) > 0x6) aR['moved'] = !![];
            if (aE['s'] > 0x1) aG(aE['s'], aR['zx'] + b1, aR['zy'] + b2);
            else {
              var b3 = aA === 0x0 && b1 > 0x0 || aA === az['length'] - 0x1 && b1 < 0x0;
              at['style']['transform'] = 'translateX(calc(' + -0x64 * aA + '% + ' + (b3 ? b1 / 0x3 : b1) + 'px))';
            }
          });

          function aX(aY) {
            if (!aP[aY['pointerId']]) return;
            delete aP[aY['pointerId']], aQ = aU()['length'], az[aA]['classList']['remove']('is-held');
            if (aS) {
              if (aQ < 0x2) {
                aS = null;
                if (aE['s'] < 1.05) aG(0x1, 0x0, 0x0);
                if (aQ === 0x1) aW(aU()[0x0]), aR['moved'] = !![];
                else aR = null;
              }
              return;
            }
            if (!aR) return;
            var aZ = aY['clientX'] - aR['x'],
              b0 = aR['moved'];
            aR = null;
            if (aE['s'] === 0x1) {
              if (b0 && aZ < -0x32) aI(aA + 0x1);
              else {
                if (b0 && aZ > 0x32) aI(aA - 0x1);
                else aI(aA);
              }
            }
            var b1 = az[aA]['getBoundingClientRect'](),
              b2 = aY['clientX'] >= b1['left'] && aY['clientX'] <= b1['right'] && aY['clientY'] >= b1['top'] && aY['clientY'] <= b1['bottom'];
            if (!b0 && aY['type'] === 'pointerup' && b2) {
              var b3 = Date['now']();
              if (b3 - aT < 0x140) {
                aT = 0x0;
                if (aE['s'] > 0x1) aG(0x1, 0x0, 0x0);
                else aH(2.5, aY['clientX'], aY['clientY']);
              } else aT = b3;
            }
          }
          ay['addEventListener']('pointerup', aX), ay['addEventListener']('pointercancel', aX);
        }

        function aK(aP) {
          if (!aB) return;
          if (aP['key'] === 'Escape') {
            aP['preventDefault'](), aN();
            return;
          }
          if (aP['key'] === 'ArrowLeft') {
            aI(aA - 0x1);
            return;
          }
          if (aP['key'] === 'ArrowRight') {
            aI(aA + 0x1);
            return;
          }
          if (aP['key'] !== 'Tab') return;
          var aQ = [aw, ax, av]['filter'](function(aT) {
              return !aT['disabled'] && aT['offsetParent'] !== null;
            }),
            aR = aQ['indexOf'](document['activeElement']);
          aP['preventDefault']();
          var aS = aP['shiftKey'] ? aR <= 0x0 ? aQ['length'] - 0x1 : aR - 0x1 : (aR + 0x1) % aQ['length'];
          aQ[aS]['focus']();
        }

        function aL(aP, aQ) {
          if (aB) return;
          ao();
          if (!as) aF();
          clearTimeout(aD), aB = !![], aC = aQ, aI(aP, !![]), as['hidden'] = ![], h['classList']['add']('is-viewing'), void as['offsetWidth'], as['classList']['add']('is-open'), history['pushState']({
            'moments': !![]
          }, ''), document['addEventListener']('keydown', aK), av['focus']({
            'preventScroll': !![]
          });
        }

        function aM() {
          if (!aB) return;
          aB = ![], document['removeEventListener']('keydown', aK), am(aA, !![]), ap(), as['classList']['remove']('is-open'), h['classList']['remove']('is-viewing'), aD = setTimeout(function() {
            as['hidden'] = !![], aG(0x1, 0x0, 0x0);
          }, i ? 0x0 : 0x12c);
          if (aC) aC['focus']({
            'preventScroll': !![]
          });
        }

        function aN() {
          if (history['state'] && history['state']['moments']) history['back']();
          else aM();
        }
        window['addEventListener']('popstate', aM);
      }(),
      // Blessing button and butterfly animations in the thank-you scene.
      function N() {
        var O = document['querySelector']('.thanks');
        if (!O) return;
        var P = O['querySelector']('.thanks__words'),
          Q = O['querySelector']('.thanks__sky'),
          R = document['querySelector']('.foot__send'),
          S = document['querySelector']('.foot__note'),
          T = document['querySelector']('.foot__flight'),
          U = {};
        try {
          U = JSON['parse'](O['querySelector']('.thanks-config')['textContent']);
        } catch (ah) {}
        var V = U['blessings'] && U['blessings']['length'] ? U['blessings'] : ['With all our love, for always.'],
          W = U['butterfly'] || 'assets/media/templates/butterfly-pink',
          X = !i && !!Element['prototype']['animate'],
          Y = window['matchMedia']('(min-aspect-ratio: 1 / 1)'),
          Z = document['documentElement'],
          a0 = window['matchMedia']('(hover: hover) and (pointer: fine)'),
          a1 = -0x1;

        function a2() {
          var ai = Z['clientWidth'];
          if (ai === a1 && !a0['matches']) return;
          a1 = ai;
          var aj = Math['max'](0x258, Math['min'](window['innerHeight'], Z['clientHeight'] || window['innerHeight']));
          Z['style']['setProperty']('--thanks-h', aj + 'px'), Z['classList']['toggle']('thanks-framed', !Y['matches'] && ai > aj * 0x3ad / 0x688);
        }
        a2(), window['addEventListener']('resize', a2), Array['prototype']['forEach']['call'](P['children'], function(ai, aj) {
          ai['style']['setProperty']('--i', aj);
        });

        function a3(ai, aj) {
          var ak = p(W, 'bf-free is-flying');
          return ak['el']['style']['setProperty']('--bf-w', ai + 'px'), (aj || Q)['appendChild'](ak['el']), ak;
        }

        function a4(ai, aj) {
          return ai['toFixed'](0x1) + 'px ' + aj['toFixed'](0x1) + 'px';
        }

        function a5() {
          var ai = O['clientWidth'],
            aj = O['clientHeight'],
            ak = Y['matches'],
            al = ak ? Math['max'](aj, ai * 0x3ad / 0x687) : aj;
          return {
            'w': ai,
            'h': aj,
            'artH': al,
            'x': ai / 0x2,
            'y': aj - (0x1 - (ak ? 0.58 : 0.68)) * al
          };
        }
        var a6 = [],
          a7 = [{
            'size': 0x22,
            'a': 0x1,
            'b': 0x2,
            'phase': 0x0,
            'dur': 0x4a38,
            'dx': 0x0,
            'dy': 0.02,
            'rx': 0.3,
            'ry': 0.045
          }, {
            'size': 0x1c,
            'a': 0x2,
            'b': 0x3,
            'phase': 1.7,
            'dur': 0x6590,
            'dx': -0.04,
            'dy': -0.01,
            'rx': 0.22,
            'ry': 0.035
          }];

        function a8(ai, aj) {
          if (ai['anims']) ai['anims']['forEach'](function(aw) {
            aw['cancel']();
          });
          var ak = a5(),
            al = Math['min'](ak['w'] * aj['rx'], ak['artH'] * 0.2),
            am = ak['x'] + ak['w'] * aj['dx'],
            an = ak['y'] + ak['artH'] * aj['dy'],
            ao = ak['artH'] * aj['ry'],
            ap = [],
            aq = 0x0,
            ar = 0x60;
          for (var as = 0x0; as <= ar; as++) {
            var at = as / ar * Math['PI'] * 0x2,
              au = al * aj['a'] * Math['cos'](aj['a'] * at + aj['phase']);
            aq = Math['max'](aq, Math['abs'](au)), ap['push']({
              'x': am + al * Math['sin'](aj['a'] * at + aj['phase']),
              'y': an + ao * Math['sin'](aj['b'] * at),
              'vx': au
            });
          }
          var av = {
            'duration': aj['dur'],
            'iterations': Infinity
          };
          ai['anims'] = [ai['el']['animate'](ap['map'](function(aw, ax) {
            return {
              'offset': ax / ar,
              'translate': a4(aw['x'], aw['y'])
            };
          }), av), ai['tilt']['animate'](ap['map'](function(aw, ax) {
            return {
              'offset': ax / ar,
              'rotate': (aw['vx'] / aq * 0x1a)['toFixed'](0x1) + 'deg'
            };
          }), av)];
          if (!a9) ai['anims']['forEach'](function(aw) {
            aw['pause']();
          });
        }
        var a9 = ![];

        function aa() {
          if (!X || a6['length']) return;
          ac = O['clientWidth'] + 'x' + O['clientHeight'], a7['forEach'](function(ai) {
            var aj = a3(ai['size']);
            aj['el']['classList']['add']('is-slowing'), a6['push']({
              'b': aj,
              'o': ai
            }), a8(aj, ai);
          });
        }
        var ab = 0x0,
          ac = '';
        window['addEventListener']('resize', function() {
          clearTimeout(ab), ab = setTimeout(function() {
            var ai = O['clientWidth'] + 'x' + O['clientHeight'];
            if (ai === ac) return;
            ac = ai, a6['forEach'](function(aj) {
              a8(aj['b'], aj['o']);
            });
          }, 0xc8);
        });
        var ad = 0x0;

        function ae() {
          if (!X || !T || ad >= 0x5) return;
          var ai = T['clientWidth'],
            aj = R['getBoundingClientRect'](),
            ak = aj['left'] + aj['width'] / 0x2,
            al = aj['top'] + 0x4,
            am = ai * (0.2 + Math['random']() * 0.6),
            an = -0x46,
            ao = (Math['random']() < 0.5 ? -0x1 : 0x1) * Math['min'](0x38, ai * 0.12),
            ap = a3(ai < 0x258 ? 0x2a : 0x30, T);
          ad++;
          var aq = [],
            ar = 0x3c;
          for (var as = 0x0; as <= ar; as++) {
            var at = as / ar,
              au = at * at * (0x3 - 0x2 * at);
            aq['push']({
              'x': ak + (am - ak) * au + ao * Math['sin'](at * Math['PI'] * 0x3) * (0x1 - at * 0.5),
              'y': al + (an - al) * (at * 0.8 + au * 0.2)
            });
          }
          var av = [],
            aw = [];
          aq['forEach'](function(aD, aE) {
            var aF = aq[Math['max'](0x0, aE - 0x1)],
              aG = aq[Math['min'](ar, aE + 0x1)],
              aH = Math['atan2'](aG['x'] - aF['x'], aF['y'] - aG['y']) * 0xb4 / Math['PI'],
              aI = aE / ar;
            av['push']({
              'offset': aI,
              'translate': a4(aD['x'], aD['y']),
              'scale': (1.1 - 0.5 * aI)['toFixed'](0x3),
              'opacity': aI < 0.04 ? aI / 0.04 : aI > 0.9 ? (0x1 - aI) / 0.1 : 0x1
            }), aw['push']({
              'offset': aI,
              'rotate': Math['max'](-0x23, Math['min'](0x23, aH))['toFixed'](0x1) + 'deg'
            });
          });
          var ax = {
            'duration': Math['max'](0x1068, Math['min'](0x1964, (al - an) * 0x6)),
            'easing': 'cubic-bezier(.35, .1, .45, 1)'
          };
          ap['tilt']['animate'](aw, ax), ap['el']['animate'](av, ax)['addEventListener']('finish', function() {
            ap['el']['remove'](), ad--;
          });
          for (var ay = 0x0; ay < 0x8; ay++) {
            var az = document['createElement']('i');
            az['className'] = 'foot__puff', T['appendChild'](az);
            var aA = -Math['PI'] / 0x2 + (Math['random']() - 0.5) * 2.4,
              aB = 0x28 + Math['random']() * 0x37,
              aC = Math['round'](Math['random']() * 0x21c - 0x10e);
            az['animate']([{
              'translate': a4(ak, al + 0x14),
              'rotate': '0deg',
              'opacity': 0x1
            }, {
              'translate': a4(ak + Math['cos'](aA) * aB, al + 0x14 + Math['sin'](aA) * aB + 0x22),
              'rotate': aC + 'deg',
              'opacity': 0x0
            }], {
              'duration': 0x44c + Math['random']() * 0x1f4,
              'easing': 'cubic-bezier(.2, .7, .4, 1)'
            })['addEventListener']('finish', function() {
              this['effect']['target']['remove']();
            });
          }
        }
        var af = 0x0,
          ag = 0x0;
        if (R) R['addEventListener']('click', function() {
          var ai = V[af % V['length']];
          af++, clearTimeout(ag), S['classList']['add']('is-hidden'), ag = setTimeout(function() {
            S['textContent'] = '“' + ai + '”', S['classList']['add']('is-blessing'), S['classList']['remove']('is-hidden');
          }, i ? 0x0 : 0x12c), ae();
        });
        'IntersectionObserver' in window ? new IntersectionObserver(function(ai) {
          ai['forEach'](function(aj) {
            a9 = aj['isIntersecting'];
            if (a9) aa();
            a6['forEach'](function(ak) {
              (ak['b']['anims'] || [])['forEach'](function(al) {
                if (a9) al['play']();
                else al['pause']();
              });
            });
          });
        }, {
          'rootMargin': '25% 0px'
        })['observe'](O) : (a9 = !![], aa());
      }());
  }());
})();
