/* =========================================================
   RTL Default Theme - Rewritten Script
   ========================================================= */

(function ($) {
  'use strict';

  /* ---------------------------------------------------------
     1) RTL به‌عنوان تم پیش‌فرض
     --------------------------------------------------------- */
  // در اولین فرصت ممکن، جهت پیش‌فرض RTL را اعمال می‌کنیم
  // اگر کاربر قبلاً LTR را ذخیره کرده باشد، از localStorage استفاده می‌کنیم
  var DIRECTION_KEY = 'tc_direction';
  var savedDirection = null;
  try {
    savedDirection = window.localStorage.getItem(DIRECTION_KEY);
  } catch (e) {
    savedDirection = null;
  }

  // پیش‌فرض: rtl
  var initialDirection = savedDirection === 'ltr' ? 'ltr' : 'rtl';

  function applyDirection(dir) {
    var $body = $('body');
    if (dir === 'ltr') {
      $body.removeClass('rtl');
      $body.attr('dir', 'ltr');
    } else {
      $body.addClass('rtl');
      $body.attr('dir', 'rtl');
    }
    // همگام‌سازی دکمه‌های جهت
    $('.btn-rtl').toggleClass('active', dir === 'rtl');
  }

  // اعمال اولیه
  applyDirection(initialDirection);

  /* ---------------------------------------------------------
     2) noConflict
     --------------------------------------------------------- */
  $.noConflict();

  /* ---------------------------------------------------------
     3) تب‌های Bootstrap (data-bs-toggle="tab")
        نمایش/مخفی کردن بخش‌های home/profile/messages/settings
     --------------------------------------------------------- */
  jQuery('a[data-bs-toggle="tab"]').on('shown.bs.tab', function (e) {
    var activated_tab = e.target;       // tab فعال‌شده
    var previous_tab = e.relatedTarget; // tab قبلی

    var map = {
      'home_tab': 'home_else',
      'profile_tab': 'profile_else',
      'messages_tab': 'messages_else',
      'settings_tab': 'settings_else'
    };

    // همه را مخفی کن
    jQuery('#home_else, #profile_else, #messages_else, #settings_else')
      .css('display', 'none');

    // فقط بخش مربوطه را نمایش بده
    if (activated_tab && map[activated_tab.id]) {
      jQuery('#' + map[activated_tab.id]).css('display', 'block');
    }
  });

  /* ---------------------------------------------------------
     4) Loader
     --------------------------------------------------------- */
  jQuery(window).on('load', function () {
    jQuery('.se-pre-con').fadeOut('slow');
  });

  /* ---------------------------------------------------------
     5) DOM Ready - بخش اصلی
     --------------------------------------------------------- */
  jQuery(document).ready(function () {

    /* ---------- 5.1 سایدبار: دکمه کوچک/بزرگ ---------- */
    jQuery('#tc_aside_toggle').on('click', function () {
      jQuery('body').toggleClass('aside-minimize');
    });

    // هاور روی سایدبار
    jQuery('#tc_aside').hover(function () {
      jQuery('body').toggleClass('aside-minimize-hover');
    });

    /* ---------- 5.2 منوی سایدبار: باز کردن nav-collapse ---------- */
    jQuery('#basic-input .nav-link').on('click', function () {
      jQuery('.nav-collapse').addClass('show');
    });

    /* ---------- 5.3 منوی موبایل ---------- */
    jQuery('#tc_aside_mobile_toggle').on('click', function () {
      jQuery('#tc_aside').toggleClass('aside-on');
      jQuery('.aside-overlay').addClass('active');
    });

    jQuery('.aside-overlay').on('click', function () {
      jQuery('#tc_aside').removeClass('aside-on');
      jQuery('.aside-overlay').removeClass('active');
    });

    /* ---------- 5.4 Account offCanvas ---------- */
    jQuery('#tc_quick_user_toggle').on('click', function () {
      jQuery('#kt_quick_user').addClass('offcanvas-on');
    });
    jQuery('#kt_quick_user_close').on('click', function () {
      jQuery('#kt_quick_user').removeClass('offcanvas-on');
    });

    /* ---------- 5.5 Topbar موبایل ---------- */
    jQuery('#tc_header_mobile_topbar_toggle').on('click', function () {
      jQuery('body').toggleClass('topbar-mobile-on');
    });

    /* ---------- 5.6 پنل رنگ (offcanvas) ---------- */
    jQuery('#kt_demo_panel_toggle').on('click', function () {
      jQuery('#kt_color_panel').addClass('offcanvas-on');
      jQuery('.offcanvas').css({ 'visibility': 'visible' });
    });
    jQuery('#kt_color_panel_close').on('click', function () {
      jQuery('#kt_color_panel').removeClass('offcanvas-on');
      jQuery('.offcanvas').css({ 'visibility': 'hidden' });
    });

    /* ---------- 5.7 پنل یادداشت‌ها و ویرایش ---------- */
    jQuery('#kt_notes_panel_toggle').on('click', function () {
      jQuery('#kt_notes_panel').addClass('offcanvas-on');
    });
    jQuery('#kt_notes_panel_close').on('click', function () {
      jQuery('#kt_notes_panel').removeClass('offcanvas-on');
    });

    jQuery('.click-edit').on('click', function () {
      jQuery('.editpopup').addClass('offcanvas-on');
    });

    jQuery('.kt_notes_panel_toggle').on('click', function () {
      jQuery('.kt_notes_panel').addClass('offcanvas-on');
    });
    jQuery('.kt_notes_panel_close').on('click', function () {
      jQuery('.kt_notes_panel').removeClass('offcanvas-on');
      jQuery('.editpopup').removeClass('offcanvas-on');
    });

    /* ---------- 5.8 تم تاریک / روشن ---------- */
    jQuery('#radio-light').on('click', function () {
      jQuery('#radio-dark').parent('label').removeClass('active');
      jQuery('body').removeClass('dark');
      jQuery('#radio-light').prop('checked', true);
      jQuery('#radio-dark').prop('checked', false);
      jQuery('#radio-light').parent('label').addClass('active');
    });

    jQuery('#radio-dark').on('click', function () {
      jQuery('#radio-light').parent('label').removeClass('active');
      jQuery('body').addClass('dark');
      jQuery('#radio-dark').prop('checked', true);
      jQuery('#radio-light').prop('checked', false);
      jQuery('#radio-dark').parent('label').addClass('active');
    });

    /* ---------- 5.9 تغییر جهت RTL/LTR ---------- */
    jQuery('.btn-rtl').on('click', function () {
      var $body = jQuery('body');
      var isRtl = $body.hasClass('rtl');

      // toggle
      var newDir = isRtl ? 'ltr' : 'rtl';
      applyDirection(newDir);

      // ذخیره در localStorage
      try {
        window.localStorage.setItem(DIRECTION_KEY, newDir);
      } catch (e) { /* ignore */ }

      // بستن پنل رنگ
      jQuery('#kt_color_panel').removeClass('offcanvas-on');
      jQuery('.offcanvas').css({ 'visibility': 'hidden' });
    });

    /* ---------- 5.10 رنگ‌های تم ---------- */
    var themeColors = [
      'color-theme-red',
      'color-theme-green',
      'color-theme-blue',
      'color-theme-yellow',
      'color-theme-navy-blue'
    ];

    function removeThemeColors() {
      jQuery('body').removeClass(themeColors.join(' '));
    }

    jQuery('#color-theme-default').on('click', function () {
      removeThemeColors();
    });

    jQuery('#color-theme-blue').on('click', function () {
      removeThemeColors();
      jQuery('body').addClass('color-theme-blue');
    });

    jQuery('#color-theme-red').on('click', function () {
      removeThemeColors();
      jQuery('body').addClass('color-theme-red');
    });

    jQuery('#color-theme-green').on('click', function () {
      removeThemeColors();
      jQuery('body').addClass('color-theme-green');
    });

    jQuery('#color-theme-yellow').on('click', function () {
      removeThemeColors();
      jQuery('body').addClass('color-theme-yellow');
    });

    jQuery('#color-theme-navy-blue').on('click', function () {
      removeThemeColors();
      jQuery('body').addClass('color-theme-navy-blue');
    });

    /* ---------- 5.11 اعتبارسنجی فرم ---------- */
    if (jQuery('#myform').length && jQuery.validator) {
      jQuery('#myform').validate({
        rules: {
          email: { required: true },
          password: { required: true }
        }
      });
    }
  });

  /* ---------------------------------------------------------
     6) گراف از جدول داده‌ها
     --------------------------------------------------------- */
  jQuery(document).ready(function () {
    if (!jQuery('#data-table').length) return;

    jQuery('#data-table').addClass('js');
    createGraph('#data-table', '.chart');

    function createGraph(dataSelector, containerSelector) {
      var bars = [];
      var figureContainer = jQuery('<div id="figure"></div>');
      var graphContainer = jQuery('<div class="graph"></div>');
      var barContainer = jQuery('<div class="bars"></div>');
      var data = jQuery(dataSelector);
      var container = jQuery(containerSelector);

      if (!data.length || !container.length) return;

      var chartData;
      var chartYMax;
      var columnGroups;

      var barTimer;
      var graphTimer;

      var tableData = {
        chartData: function () {
          var result = [];
          data.find('tbody td').each(function () {
            result.push(jQuery(this).text());
          });
          return result;
        },
        chartHeading: function () {
          return data.find('caption').text();
        },
        chartLegend: function () {
          var result = [];
          data.find('tbody th').each(function () {
            result.push(jQuery(this).text());
          });
          return result;
        },
        chartYMax: function () {
          var values = this.chartData().map(function (v) {
            return parseFloat(v) || 0;
          });
          if (!values.length) return 100;
          var max = Math.max.apply(Math, values);
          return Math.ceil(max / 100) * 100;
        },
        yLegend: function () {
          var max = this.chartYMax();
          var result = [];
          var markings = 5;
          for (var i = 0; i < markings; i++) {
            result.unshift((max * i) / (markings - 1));
          }
          return result;
        },
        xLegend: function () {
          var result = [];
          data.find('thead th').each(function () {
            result.push(jQuery(this).text());
          });
          return result;
        },
        columnGroups: function () {
          var groups = [];
          var columns = data.find('tbody tr:eq(0) td').length;
          for (var i = 0; i < columns; i++) {
            groups[i] = [];
            data.find('tbody tr').each(function () {
              groups[i].push(jQuery(this).find('td').eq(i).text());
            });
          }
          return groups;
        }
      };

      chartData = tableData.chartData();
      chartYMax = tableData.chartYMax();
      columnGroups = tableData.columnGroups();

      // ساخت گروه‌های میله‌ای
      jQuery.each(columnGroups, function (i, group) {
        var barGroup = jQuery('<div class="bar-group"></div>');
        for (var j = 0; j < group.length; j++) {
          var label = group[j];
          var barObj = {};
          barObj.label = label;
          barObj.height = Math.floor((parseFloat(label) || 0) / chartYMax * 100) + '%';
          barObj.bar = jQuery('<div class="bar fig' + j + '"><span>' + label + '%</span></div>')
            .appendTo(barGroup);
          bars.push(barObj);
        }
        barGroup.appendTo(barContainer);
      });

      // عنوان
      var chartHeading = tableData.chartHeading();
      if (chartHeading) {
        jQuery('<h4>' + chartHeading + '</h4>').appendTo(figureContainer);
      }

      // Legend
      var chartLegend = tableData.chartLegend();
      var legendList = jQuery('<ul class="legend"></ul>');
      jQuery.each(chartLegend, function (i, item) {
        jQuery('<li><span class="icon fig' + i + '"></span>' + item + '</li>')
          .appendTo(legendList);
      });
      legendList.appendTo(figureContainer);

      // X-Axis
      var xLegend = tableData.xLegend();
      var xAxisList = jQuery('<ul class="x-axis"></ul>');
      jQuery.each(xLegend, function (i, item) {
        jQuery('<li><span>' + item + '</span></li>').appendTo(xAxisList);
      });
      xAxisList.appendTo(graphContainer);

      // Y-Axis
      var yLegend = tableData.yLegend();
      var yAxisList = jQuery('<ul class="y-axis"></ul>');
      jQuery.each(yLegend, function (i, item) {
        jQuery('<li><span>' + item + '%</span></li>').appendTo(yAxisList);
      });
      yAxisList.appendTo(graphContainer);

      barContainer.appendTo(graphContainer);
      graphContainer.appendTo(figureContainer);
      figureContainer.appendTo(container);

      function displayGraph(barsList, index) {
        if (index < barsList.length) {
          jQuery(barsList[index].bar).animate({ height: barsList[index].height }, 800);
          barTimer = setTimeout(function () {
            displayGraph(barsList, index + 1);
          }, 100);
        }
      }

      function resetGraph() {
        jQuery.each(bars, function (i, b) {
          jQuery(b.bar).stop().css('height', 0);
        });
        clearTimeout(barTimer);
        clearTimeout(graphTimer);
        graphTimer = setTimeout(function () {
          displayGraph(bars, 0);
        }, 200);
      }

      jQuery('#reset-graph-button').on('click', function () {
        resetGraph();
        return false;
      });

      resetGraph();
    }
  });

  /* ---------------------------------------------------------
     7) باز کردن تب بر اساس Hash در URL
        (ادغام دو پیاده‌سازی قبلی در یک نسخه)
     --------------------------------------------------------- */
  jQuery(window).on('load', function () {
    var url = document.location.toString();
    if (url.indexOf('#') === -1) return;

    var hash = url.split('#')[1];
    if (!hash) return;

    // Bootstrap 5: از trigger یا Tab استفاده می‌کنیم
    var $tabLink = jQuery('.nav-item a[href="#' + hash + '"]');
    if ($tabLink.length && typeof bootstrap !== 'undefined' && bootstrap.Tab) {
      var tab = bootstrap.Tab.getOrCreateInstance($tabLink[0]);
      tab.show();
    } else if ($tabLink.length && jQuery.fn.tab) {
      $tabLink.tab('show');
    }
  });

  jQuery(function () {
    var url = location.href.replace(/\/$/, '');
    var hash = url.split('#');

    if (hash[1]) {
      var $pillLink = jQuery('#pills-tab a[href="#' + hash[1] + '"]');
      if ($pillLink.length && typeof bootstrap !== 'undefined' && bootstrap.Tab) {
        var pillTab = bootstrap.Tab.getOrCreateInstance($pillLink[0]);
        pillTab.show();
      }
    }

    url = location.href.replace(/\/#/, '#');
    history.replaceState(null, null, url);

    setTimeout(function () {
      jQuery(window).scrollTop(0);
    }, 400);

    jQuery('a[data-bs-toggle="pill"]').on('click', function () {
      var newUrl;
      var href = jQuery(this).attr('href');
      if (href === '#info-tab') {
        newUrl = url.split('#')[0];
      } else {
        newUrl = url.split('#')[0] + href;
      }
      history.replaceState(null, null, newUrl);
    });
  });

  /* ---------------------------------------------------------
     8) همگام‌سازی دو تب با یک کلیک
     --------------------------------------------------------- */
  jQuery('.nav-pills li a').on('click', function () {
    var href = jQuery(this).attr('href');
    jQuery('.nav-pills li a[href="' + href + '"]').tab('show');
  });

  /* ---------------------------------------------------------
     9) CTA
     --------------------------------------------------------- */
  jQuery('.cta').on('click', function () {
    jQuery(this).removeClass('active show');
  });

  /* ---------------------------------------------------------
     10) تب‌های pill و کلاس active روی تب‌های info
     --------------------------------------------------------- */
  jQuery('a[data-bs-toggle="pill"]').on('shown.bs.tab', function (e) {
    var hashValue = jQuery(e.target).attr('href');

    jQuery('#info-tab, #ad-info-tab, #pricing-tab, #seo-tab').removeClass('active');
    jQuery(hashValue + '-tab').addClass('active');
  });

  /* ---------------------------------------------------------
     11) انتخاب ماژول و ترکیب سایز/رنگ
     --------------------------------------------------------- */
  window.myselect = function () {
    var sel = document.getElementById('slc');
    if (!sel) return;
    jQuery('#' + sel.value).css('display', 'block');
  };

  window.mysizeSelect = function () {
    var selectedSize = [];
    var selectedColor = [];

    var tableShow = jQuery('#table-show');
    tableShow.empty();

    var sizeSelect = document.getElementById('sizeSelect');
    var colorSelect = document.getElementById('selectColor');

    if (sizeSelect) {
      for (var i = 0; i < sizeSelect.options.length; i++) {
        if (sizeSelect.options[i].selected) {
          selectedSize.push(sizeSelect.options[i].value);
        }
      }
    }

    if (colorSelect) {
      for (var j = 0; j < colorSelect.options.length; j++) {
        if (colorSelect.options[j].selected) {
          selectedColor.push(colorSelect.options[j].value);
        }
      }
    }

    var combos = [];

    if (selectedColor.length >= 1 && selectedSize.length === 0) {
      for (var c = 0; c < selectedColor.length; c++) {
        combos.push({ color: selectedColor[c], size: '' });
      }
    } else if (selectedSize.length >= 1 && selectedColor.length === 0) {
      for (var s = 0; s < selectedSize.length; s++) {
        combos.push({ color: '', size: selectedSize[s] });
      }
    } else {
      for (var si = 0; si < selectedSize.length; si++) {
        for (var ci = 0; ci < selectedColor.length; ci++) {
          combos.push({
            color: selectedColor[ci],
            size: selectedSize[si]
          });
        }
      }
    }

    combos.forEach(function (elem) {
      tableShow.css('display', 'block');
      tableShow.append(
        '<tr class="row m-0 text-center">' +
          '<td class="col-2">' + elem.color + '</td>' +
          '<td class="col-2">' + elem.size + '</td>' +
          '<td class="col-3 d-flex justify-content-center">' +
            '<input type="text" class="form-control w-150px text-center" id="disabledInput" placeholder="' +
            elem.color + '-' + elem.size + '" disabled="">' +
          '</td>' +
          '<td class="col-2">' +
            '<img src="./assets/images/carousel/slide1.jpg" class="h-45px w-45px img-fluid" alt="img">' +
          '</td>' +
          '<td class="col-3 d-flex justify-content-center">' +
            '<input type="text" class="form-control w-150px text-center" id="disabledInput" placeholder="Credit Card" disabled="">' +
          '</td>' +
        '</tr>'
      );
    });
  };

  jQuery('#remove-s').on('click', function () {
    jQuery('#Size').css('display', 'none');
  });
  jQuery('#remove-c').on('click', function () {
    jQuery('#Color').css('display', 'none');
  });

  /* ---------------------------------------------------------
     12) انتخاب thumbnail
     --------------------------------------------------------- */
  jQuery('.thumbnail .detail-link').on('click', function () {
    jQuery(this).parent('.thumbnail').toggleClass('active');
  });

  jQuery('.selectall').on('click', function () {
    jQuery('.thumbnail .detail-link').parent().addClass('active');
  });

  jQuery('.unselectall').on('click', function () {
    jQuery('.thumbnail .detail-link').parent().removeClass('active');
  });

  jQuery('#checkbox1').on('click', function () {
    if (jQuery(this).is(':checked')) {
      jQuery('.changeme').html('UnSelect All');
      jQuery('.thumbnail .detail-link').parent().addClass('active');
    } else {
      jQuery('.thumbnail .detail-link').parent().removeClass('active');
      jQuery('.changeme').html('Select All <small class="text-muted">(1 Item Selected)</small>');
    }
    var checked = jQuery('input', this).is(':checked');
    jQuery('span', this).text(checked ? 'Off' : 'On');
  });

  /* ---------------------------------------------------------
     13) Load More
     --------------------------------------------------------- */
  jQuery(document).ready(function () {
    var $items = jQuery('.loadingmore');
    if (!$items.length) return;

    $items.slice(0, 12).show();

    var numberingEl = document.getElementById('numbering');
    var totalNumberEl = document.getElementById('totalnumber');

    var getnumber = numberingEl ? parseInt(numberingEl.innerHTML, 10) || 0 : 0;
    var totalgetnumber = $items.length;

    if (totalNumberEl) {
      totalNumberEl.innerHTML = totalgetnumber;
    }

    jQuery('#loadMore').on('click', function (e) {
      e.preventDefault();
      jQuery('.loadingmore:hidden').slice(0, 6).slideDown();
      getnumber = parseInt(getnumber, 10) + 6;
      if (numberingEl) {
        numberingEl.innerHTML = getnumber;
      }
      if (jQuery('.loadingmore:hidden').length === 0) {
        jQuery('#loadMore').text('No Content').addClass('noContent');
      }
    });
  });

  /* ---------------------------------------------------------
     14) Pin
     --------------------------------------------------------- */
  jQuery(document).ready(function () {
    jQuery('.pin-click').on('click', function () {
      var id = jQuery(this).attr('id');
      var $pinNot = jQuery('#' + id + ' .pin-fixnot.dis-block');
      var $pin = jQuery('#' + id + ' .pin.dis-block');

      if ($pinNot.length === 1) {
        jQuery('#' + id + ' .pin-fixnot').removeClass('dis-block').addClass('dis-none');
        jQuery('#' + id + ' .pin').addClass('dis-block border-bottoms').removeClass('dis-none');
      }

      if ($pin.length === 1) {
        jQuery('#' + id + ' .pin-fixnot').addClass('dis-block').removeClass('dis-none');
        jQuery('#' + id + ' .pin').removeClass('dis-block border-bottoms').addClass('dis-none');
      }
    });
  });

  jQuery('.pin-fix').on('click', function () {
    jQuery('.pin-fix').hide();
    jQuery('.pin-fixnot').show();
    jQuery('.pincard .card-body').removeClass('border-bottoms');
  });

  /* ---------------------------------------------------------
     15) صفحه‌بندی / لینک‌ها
     --------------------------------------------------------- */
  jQuery('.linkclick').on('click', function () {
    jQuery('.selectpage').removeClass('active');
    jQuery(this).parent('.selectpage').addClass('active');
  });

  /* ---------------------------------------------------------
     16) شمارنده‌ها (Counter)
     --------------------------------------------------------- */
  (function () {
    var counters = document.querySelectorAll('.counter');
    var speed = 200;

    counters.forEach(function (counter) {
      var updateCount = function () {
        var target = +counter.getAttribute('data-bs-target');
        var count = +counter.innerText;
        var inc = target / speed;

        if (count < target) {
          counter.innerText = count + inc;
          setTimeout(updateCount, 1);
        } else {
          counter.innerText = target;
        }
      };
      updateCount();
    });
  })();

  /* ---------------------------------------------------------
     17) Fullscreen
     --------------------------------------------------------- */
  var elem = document.documentElement;

  window.openFullscreen = function () {
    jQuery('#kt_open_fullscreen').hide();
    jQuery('#kt_close_fullscreen').show();

    if (elem.requestFullscreen) {
      elem.requestFullscreen();
    } else if (elem.mozRequestFullScreen) {
      elem.mozRequestFullScreen();
    } else if (elem.webkitRequestFullscreen) {
      elem.webkitRequestFullscreen();
    } else if (elem.msRequestFullscreen) {
      elem.msRequestFullscreen();
    }
  };

  window.closeFullscreen = function () {
    jQuery('#kt_close_fullscreen').hide();
    jQuery('#kt_open_fullscreen').show();

    if (document.exitFullscreen) {
      document.exitFullscreen();
    } else if (document.mozCancelFullScreen) {
      document.mozCancelFullScreen();
    } else if (document.webkitExitFullscreen) {
      document.webkitExitFullscreen();
    } else if (document.msExitFullscreen) {
      document.msExitFullscreen();
    }
  };

  /* ---------------------------------------------------------
     18) ProgressBar plugin
     --------------------------------------------------------- */
  (function ($) {
    $.fn.bekeyProgressbar = function (options) {
      options = $.extend({
        animate: true,
        animateText: true
      }, options);

      var $this = jQuery(this);
      var $progressBar = $this;
      var $progressCount = $progressBar.find('.ProgressBar-percentage--count');
      var $circle = $progressBar.find('.ProgressBar-circle');
      var percentageProgress = $progressBar.attr('data-progress');
      var percentageRemaining = (100 - percentageProgress);
      var percentageText = $progressCount.parent().attr('data-progress');

      var radius = $circle.attr('r');
      var diameter = radius * 2;
      var circumference = Math.round(Math.PI * diameter);

      var percentage = circumference * percentageRemaining / 100;

      $circle.css({
        'stroke-dasharray': circumference,
        'stroke-dashoffset': percentage
      });

      if (options.animate === true) {
        $circle.css({ 'stroke-dashoffset': circumference }).animate({
          'stroke-dashoffset': percentage
        }, 3000);
      }

      if (options.animateText === true) {
        jQuery({ Counter: 0 }).animate(
          { Counter: percentageText },
          {
            duration: 3000,
            step: function () {
              $progressCount.text(Math.ceil(this.Counter) + '%');
            }
          }
        );
      } else {
        $progressCount.text(percentageText + '%');
      }
    };
  })(jQuery);

  jQuery(document).ready(function () {
    if (!jQuery('.ProgressBar-circle').length) return;

    jQuery('.ProgressBar--animateNone').bekeyProgressbar({
      animate: false,
      animateText: false
    });

    jQuery('.ProgressBar--animateCircle').bekeyProgressbar({
      animate: true,
      animateText: false
    });

    jQuery('.ProgressBar--animateText').bekeyProgressbar({
      animate: false,
      animateText: true
    });

    jQuery('.ProgressBar--animateAll').bekeyProgressbar();
  });

  /* ---------------------------------------------------------
     19) Countdown
     --------------------------------------------------------- */
  jQuery(document).ready(function () {
    if (!jQuery('.countdown2').length) return;

    setInterval(function () {
      var d = new Date();
      var days = 365 - d.getDay();
      var hours = 24 - d.getHours();
      var min = 60 - d.getMinutes();
      if ((min + '').length === 1) {
        min = '0' + min;
      }
      var sec = 60 - d.getSeconds();
      if ((sec + '').length === 1) {
        sec = '0' + sec;
      }
      jQuery('.countdown2 .days').html(days + '<small>d</small>');
      jQuery('.countdown2 .hours').html(hours + '<small>h</small>');
      jQuery('.countdown2 .mintues').html(min + '<small>m</small>');
      jQuery('.countdown2 .seconds').html(sec + '<small>s</small>');
    }, 1000);
  });

  /* ---------------------------------------------------------
     20) Pace
     --------------------------------------------------------- */
  if (typeof paceOptions === 'undefined') {
    window.paceOptions = { elements: true };
  }

  /* ---------------------------------------------------------
     21) ماشین‌حساب
     --------------------------------------------------------- */
  (function () {
    var input = document.getElementById('input');
    if (!input) return;

    var number = document.querySelectorAll('.numbers div');
    var operator = document.querySelectorAll('.operators div');
    var result = document.getElementById('result');
    var clear = document.getElementById('clear');
    var resultDisplayed = false;

    for (var i = 0; i < number.length; i++) {
      number[i].addEventListener('click', function (e) {
        var currentString = input.innerHTML;
        var lastChar = currentString[currentString.length - 1];

        if (resultDisplayed === false) {
          input.innerHTML += e.target.innerHTML;
        } else if (
          resultDisplayed === true &&
          (lastChar === '+' || lastChar === '-' || lastChar === '×' || lastChar === '÷')
        ) {
          resultDisplayed = false;
          input.innerHTML += e.target.innerHTML;
        } else {
          resultDisplayed = false;
          input.innerHTML = '';
          input.innerHTML += e.target.innerHTML;
        }
      });
    }

    for (var j = 0; j < operator.length; j++) {
      operator[j].addEventListener('click', function (e) {
        var currentString = input.innerHTML;
        var lastChar = currentString[currentString.length - 1];

        if (lastChar === '+' || lastChar === '-' || lastChar === '×' || lastChar === '÷') {
          var newString = currentString.substring(0, currentString.length - 1) + e.target.innerHTML;
          input.innerHTML = newString;
        } else if (currentString.length === 0) {
          // nothing
        } else {
          input.innerHTML += e.target.innerHTML;
        }
      });
    }

    if (result) {
      result.addEventListener('click', function () {
        var inputString = input.innerHTML;
        var numbers = inputString.split(/\+|\-|\×|\÷/g);
        var operators = inputString.replace(/[0-9]|\./g, '').split('');

        var divide = operators.indexOf('÷');
        while (divide !== -1) {
          numbers.splice(divide, 2, numbers[divide] / numbers[divide + 1]);
          operators.splice(divide, 1);
          divide = operators.indexOf('÷');
        }

        var multiply = operators.indexOf('×');
        while (multiply !== -1) {
          numbers.splice(multiply, 2, numbers[multiply] * numbers[multiply + 1]);
          operators.splice(multiply, 1);
          multiply = operators.indexOf('×');
        }

        var subtract = operators.indexOf('-');
        while (subtract !== -1) {
          numbers.splice(subtract, 2, numbers[subtract] - numbers[subtract + 1]);
          operators.splice(subtract, 1);
          subtract = operators.indexOf('-');
        }

        var add = operators.indexOf('+');
        while (add !== -1) {
          numbers.splice(add, 2, parseFloat(numbers[add]) + parseFloat(numbers[add + 1]));
          operators.splice(add, 1);
          add = operators.indexOf('+');
        }

        input.innerHTML = numbers[0];
        resultDisplayed = true;
      });
    }

    if (clear) {
      clear.addEventListener('click', function () {
        input.innerHTML = '';
      });
    }
  })();

  /* ---------------------------------------------------------
     22) ویرایشگرها (ClassicEditor / InlineEditor)
     --------------------------------------------------------- */
  if (typeof ClassicEditor !== 'undefined') {
    ['#editor', '#editor3'].forEach(function (selector) {
      var el = document.querySelector(selector);
      if (el) {
        ClassicEditor.create(el, {
          toolbar: ['heading', '|', 'bold', 'italic', 'link'],
          alignment: {
            options: ['left', 'right']
          }
        }).catch(function (error) {
          console.error(error);
        });
      }
    });
  }

  if (typeof InlineEditor !== 'undefined') {
    var inlineEl = document.querySelector('#editor2');
    if (inlineEl) {
      InlineEditor.create(inlineEl).catch(function (error) {
        console.error(error);
      });
    }
  }

})(jQuery);