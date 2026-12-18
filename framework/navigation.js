$(document).ready(function () {

  $(".m-1477c").click(function (e) {
    $('.header').toggleClass('m-e2b68');
    $('#key').focus();
    e.stopPropagation();
  })
  $(document).click(function () {
    $('.header').removeClass('m-e2b68');
  })
  $(".search").click(function (e) {
    e.stopPropagation();
  })



  // privacy
  $('.m-a25b2 .m-806eb,.m-a25b2 .m-35f99').click(function () {

    var Days = 3650;
    var exp = new Date();
    exp.setTime(exp.getTime() + Days * 24 * 60 * 60 * 1000);
    document.cookie = "name=test" + ";expires=" + exp.toGMTString() + ";path=/";
    $('.m-a25b2').addClass('m-1df23');
  })


  $(".m-a7e6d").click(function (e) {
    $(".nav").slideToggle();
    $(this).attr("aria-expanded", $(this).attr("aria-expanded") !== "true");
    e.stopPropagation();
  });
  // Keyboard use of the menu and search toggles (they are <div role="button">), Escape closes the menu.
  $(".m-a7e6d, .m-1477c").on("keydown", function (e) {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); $(this).trigger("click"); }
  });
  $(document).on("keydown", function (e) {
    if (e.key === "Escape" && $(".m-a7e6d").attr("aria-expanded") === "true") {
      $(".nav").slideUp(); $(".m-a7e6d").attr("aria-expanded", "false").trigger("focus");
    }
  });

  $(".nav ul li.has-sub > a").attr({
    "aria-haspopup": "true",
    "aria-expanded": "false"
  }).click(function (e) {
    if ($(window).width() <= 1100) {
      e.preventDefault();
      e.stopPropagation();

      var $parent = $(this).parent();
      $parent.toggleClass("sub-open");
      $parent.siblings(".has-sub").removeClass("sub-open");
      $parent.siblings(".has-sub").children("a").attr("aria-expanded", "false");
      $(this).attr("aria-expanded", $parent.hasClass("sub-open"));
    }
  });


  $(".m-d9181").click(function () {
    $("body,html").animate({
      "scrollTop": 0
    }, 500);
  });
  $(window).on("scroll resize", function () {
    var _top = $(window).scrollTop();
    var viewportWidth = $(window).width();

    if (_top < 400) {
      $(".m-d9181").stop(true).fadeOut(500);
      if (viewportWidth <= 768) {
        $(".m-60a69").stop(true).fadeOut(500);
      }
    } else {
      $(".m-d9181").stop(true).fadeIn(500);
      if (viewportWidth <= 768) {
        $(".m-60a69").stop(true).fadeIn(500);
      }
    }
  }).trigger("scroll");

  $(".TAB_CLICK li").click(function () {

    $(".TAB_CLICK li").removeClass('on');
    $(this).addClass('on');
    $('.table-box').hide();
    $('.table-box').eq($(this).index()).show();

  });
  $('#m-c0fb4').keypress(function (event) {
    if (event.which === 13) {
      event.preventDefault();
      $('#m-12e3c').submit();
    }
  });

  $('#key').keypress(function (event) {
    if (event.which === 13) {
      event.preventDefault();
      $('#m-4c1ae').submit();
    }
  });




  if ($(window).width() > 1100) { // desktop mega-menus (the hamburger menu takes over at <= 1100px)
    var product_v = $('.nav>ul>li').attr('data-value');
    var justLoaded = true;

    function setHoverStyles(show) {
      $('.m-55bf0').css('background', show ? '#ffffff' : 'linear-gradient(to bottom,#001b34 0%,rgba(250,250,250,0))');
      $('.logo>img').each(function(){if(!this.dataset.cmsOverride)this.src='/brand/metline-logo.png';});
      $('.m-1477c>img').each(function(){if(!this.dataset.cmsOverride)this.src='/brand/icons/search-white.svg';});
      $('.header .nav>ul>li>a').css('color', show ? '#001b34' : '#ffffff');
      if (!show && product_v != 1) {
        if ($('.header').hasClass('m-dbb02')) {
            $('.header').css('background-color', 'transparent');
        } else {
            $('.header').css('background-color', '#001b34');
        }
      }
    }

    function handleHover(hoverElementId, menuItemId) {
      $(menuItemId).hover(
        function () {
          justLoaded = false;
          $(hoverElementId).find('.m-ae851>a').removeClass('m-d5b36');
          $(hoverElementId).find('.m-fc733').closest('.m-ae851').children('a').addClass('m-d5b36');
          var hdr = document.querySelector('.header');
          if (hdr) {
            $(hoverElementId).css('top', Math.round(hdr.getBoundingClientRect().bottom + window.pageYOffset) + 'px');
          }
          $(hoverElementId).show();
          setHoverStyles(true);
          $(this).children('a').css('color', '#1460aa');
          $('.m-d5b36').css({ 'color': '#112a42', 'font-weight': 'bold' });
          $('.m-ae851>ul').hide();
          $('.m-fc733').show();
          if (product_v != 1) {
            $('.header').css('background-color', '#ffffff');
          }
        },
        function () {
          $(hoverElementId).hide();
          setHoverStyles(false);
        }
      );
    }

    // Apply hover effect to menu items
    handleHover('#m-8a881', '#m-aad90');
    handleHover('#m-86b38', '#m-b0b91');
    handleHover('#m-55c46', '#m-13a57');
    handleHover('#m-362c2', '#m-6db2e');

    // Keyboard access to the desktop mega-menus (they open on hover only): focusing the menu item opens its
    // panel, ArrowDown moves into it, Escape closes it, and focus leaving both item and panel closes it.
    [['#m-8a881', '#m-aad90'], ['#m-86b38', '#m-b0b91'], ['#m-55c46', '#m-13a57'], ['#m-362c2', '#m-6db2e']].forEach(function (pair) {
      var $panel = $(pair[0]), $item = $(pair[1]), $link = $item.children('a');
      if (!$panel.length || !$item.length) return;
      $link.attr({ 'aria-haspopup': 'true', 'aria-expanded': 'false' });
      var open = function () { $item.trigger('mouseenter'); $link.attr('aria-expanded', 'true'); };
      var close = function () { $item.trigger('mouseleave'); $panel.hide(); $link.attr('aria-expanded', 'false'); };
      var refocusing = false; // returning focus after Escape must not re-open the panel
      $link.on('focus', function () { if ($(window).width() > 1100 && !refocusing) open(); });
      $link.on('keydown', function (e) {
        if (e.key === 'ArrowDown' && $(window).width() > 1100) { e.preventDefault(); open(); $panel.find('a:visible').first().trigger('focus'); }
        if (e.key === 'Escape') { close(); }
      });
      $panel.on('keydown', function (e) { if (e.key === 'Escape') { close(); refocusing = true; $link.trigger('focus'); refocusing = false; } });
      $item.add($panel).on('focusout', function (e) {
        var to = e.relatedTarget;
        if (!to || (!$item[0].contains(to) && !$panel[0].contains(to))) close();
      });
    });

    // Handle hover for panel elements
    $('.m-bb6cb').hover(
      function () {
        $(this).show();

        $('.m-55bf0').css('background', '#ffffff');
        $('.logo>img').each(function(){if(!this.dataset.cmsOverride)this.src='/brand/logo-blue.svg';});
        $('.m-1477c>img').each(function(){if(!this.dataset.cmsOverride)this.src='/brand/icons/search-white.svg';});
        var customValue = $(this).data("value");
        $('#' + customValue).children('a').css('color', '#1460aa');
        if (product_v == 1) {
          $('.header .nav>ul>li>a').css('color', '#001b34');
        } else {
          $('.header').css('background-color', '#ffffff');
          $('.header .nav>ul>li>a').css('color', '#001b34');
        }


      },
      function () {
        $(this).hide();

        $('.header .nav>ul>li>a').css('color', '#ffffff');
        $('.logo>img').each(function(){if(!this.dataset.cmsOverride)this.src='/brand/logo-white.svg';});
        $('.m-1477c>img').each(function(){if(!this.dataset.cmsOverride)this.src='/brand/icons/search-white.svg';});
        $('.m-ae851').children('a').css('color', '#808080');
        $('.m-ae851').children('a').css('font-weight', 'normal');
        $('.m-ae851').children('span').css('color', '#808080');
        $('.m-ae851').children('span').css('font-weight', 'normal');
        var customValue = $(this).data("value");
        $('#' + customValue).children('a').css('color', '#ffffff');
        if (product_v == 1) {

          $('.m-55bf0').css('background', 'linear-gradient(to bottom,#001b34 0%,rgba(250,250,250,0))');
        } else {
            if ($('.header').hasClass('m-dbb02')) {
                $('.header').css('background-color', 'transparent');
            } else {
                $('.header').css('background-color', '#001b34');
            }
        }

      }
    );
    // The Products panel has its own controller below (hover intent, three levels).
    $('.m-bb6cb:not(.mm-products) .m-ae851').hover(
      function () {
        $(this).siblings('.m-ae851').children('a').removeClass('m-d5b36');
        $(this).children('a').addClass('m-d5b36');
        $('.m-ae851>ul').css('display', 'none');
        $(this).children('ul').css('display', 'block');
        $(this).siblings('.m-ae851').children('a').css('color', '#808080');
        $(this).siblings('.m-ae851').children('a').css('font-weight', 'normal');
        $(this).siblings('.m-ae851').children('span').css('color', '#808080');
        $(this).siblings('.m-ae851').children('span').css('font-weight', 'normal');
        $(this).children('a').css('color', '#112a42');
        $(this).children('a').css('font-weight', 'bold');
        $(this).children('span').css('color', '#112a42');
        $(this).children('span').css('font-weight', 'bold');
      }
    );

    function updateKnowledgeFeatured($column) {
      var $materials = $column.children('ul').children('.m-8d20a');
      var $cards = $('#m-86b38 .m-3c994>li:not(.mm-feat-title)');

      $materials.show();
      $materials.slice(0, 4).each(function (index) {
        var $material = $(this);
        var $sourceLink = $material.children('a').first();
        var href = $.trim($sourceLink.attr('href') || '');
        var image = $.trim($material.attr('data-featured-image')||'/verified/images/coil-stock-600.webp');
        var title = $.trim($sourceLink.text());
        var $cardLinks = $cards.eq(index).children('a');
        var $imageLink = $cardLinks.eq(0);
        var $titleLink = $cardLinks.eq(1);
        var $image = $imageLink.children('img');

        if (href) {
          $imageLink.attr('href', href);
          $titleLink.attr('href', href);
        } else {
          $imageLink.removeAttr('href');
          $titleLink.removeAttr('href');
        }

        $titleLink.text(title);

        if (image) {
          $image
            .off('error.knowledgeFeatured')
            .one('error.knowledgeFeatured', function () {
              $(this).removeAttr('src').attr('alt', '').hide();
            })
            .attr({
              'src': image,
              'alt': title
            })
            .show();
        } else {
          $image
            .off('error.knowledgeFeatured')
            .removeAttr('src')
            .attr('alt', '')
            .hide();
        }
      });

      $materials.slice(0, 4).hide();
    }

    // ---- Products mega-menu: category rail -> subcategories -> grades (markup: scripts/catalogue_menu.py) ----
    (function () {
      var $pp = $('#m-8a881.mm-products');
      if (!$pp.length) return;
      var catTimer, subTimer, pointer = 'mouse', INTENT = 140;

      function activateSub($sub) {
        clearTimeout(subTimer);
        $sub.addClass('mm-sub-on').children('.mm-sub-a').attr('aria-expanded', 'true');
        $sub.siblings('.mm-sub').removeClass('mm-sub-on').children('.mm-sub-a').attr('aria-expanded', 'false');
      }
      function activateCat($li) {
        clearTimeout(catTimer);
        $li.siblings('.m-ae851').children('a').removeClass('m-d5b36').attr('aria-expanded', 'false');
        $li.children('a').addClass('m-d5b36').attr('aria-expanded', 'true');
        $pp.find('.m-ae851>ul').css('display', 'none');
        $li.children('ul').css('display', 'block');
        $pp.toggleClass('mm-l3-open', $li.hasClass('mm-has-sub'));
      }
      function reset() {
        $pp.find('.mm-l2').each(function () { activateSub($(this).children('.mm-sub').first()); });
        activateCat($pp.find('.m-ae851').first());
      }
      $pp.find('.m-ae851>a').attr('aria-expanded', 'false');
      reset();
      $('#m-aad90').on('mouseenter', reset);

      // Hover intent: a short pause before switching, so a diagonal move towards the next column
      // does not flip the menu to whatever row the pointer crosses on the way.
      $pp.on('mouseenter', '.m-ae851', function () {
        var $li = $(this);
        clearTimeout(catTimer);
        if (!$li.children('a').hasClass('m-d5b36')) catTimer = setTimeout(function () { activateCat($li); }, INTENT);
      });
      $pp.on('mouseenter', '.mm-sub', function () {
        var $sub = $(this);
        clearTimeout(subTimer);
        if (!$sub.hasClass('mm-sub-on')) subTimer = setTimeout(function () { activateSub($sub); }, INTENT);
      });
      $pp.on('mouseleave', function () { clearTimeout(catTimer); clearTimeout(subTimer); });

      // Touch on a large screen: the first tap opens a category/subcategory, a second tap follows its link.
      // State is read at press time: the press itself focuses the link, and focus opens it before the click.
      var wasOpen = false;
      function press(e, type) {
        pointer = type;
        var $t = $(e.target), $sub = $t.closest('.mm-sub-a');
        wasOpen = $sub.length ? $sub.parent().hasClass('mm-sub-on') : $t.closest('.m-ae851>a').hasClass('m-d5b36');
      }
      $pp.on('pointerdown', function (e) { press(e, (e.originalEvent && e.originalEvent.pointerType) || 'mouse'); });
      if ($pp[0].addEventListener) $pp[0].addEventListener('touchstart', function (e) { press(e, 'touch'); }, { passive: true });
      $pp.on('click', '.m-ae851>a', function (e) {
        if (pointer !== 'mouse' && !wasOpen) { e.preventDefault(); activateCat($(this).parent()); }
        pointer = 'mouse';
      });
      $pp.on('click', '.mm-sub-a', function (e) {
        if (this.tagName === 'BUTTON' || (pointer !== 'mouse' && !wasOpen)) { e.preventDefault(); activateSub($(this).parent()); }
        pointer = 'mouse';
      });

      // Keyboard: focus opens a level; arrows move within a column (Up/Down) and between columns (Left/Right).
      $pp.on('focusin', '.m-ae851>a', function () { activateCat($(this).parent()); });
      $pp.on('focusin', '.mm-sub-a', function () { activateSub($(this).parent()); });
      function column(el) {
        var $el = $(el), $l3 = $el.closest('.mm-l3');
        if ($l3.length) return $l3.find('a');
        if ($el.parent().hasClass('m-ae851')) return $pp.find('.m-ae851>a');
        return $el.closest('.m-ae851>ul').children('li').children('a, .mm-sub-a');
      }
      $pp.on('keydown', 'a, .mm-sub-a', function (e) {
        var k = e.key, $col = column(this), i = $col.index(this), $t = $();
        if (k === 'ArrowDown' || k === 'ArrowUp') $t = $col.eq((i + (k === 'ArrowDown' ? 1 : -1) + $col.length) % $col.length);
        else if (k === 'ArrowRight') {
          if ($(this).parent().hasClass('m-ae851')) $t = $(this).next('ul').children('li').children('a, .mm-sub-a').first();
          else if ($(this).hasClass('mm-sub-a')) $t = $(this).next('.mm-l3').find('a').first();
        } else if (k === 'ArrowLeft') {
          var $l3 = $(this).closest('.mm-l3');
          $t = $l3.length ? $l3.prev('.mm-sub-a') : $(this).closest('.m-ae851').children('a');
          if ($t[0] === this) $t = $();
        }
        if ($t.length) { e.preventDefault(); $t.trigger('focus'); }
      });
    })();

    $('#m-b0b91').on('mouseenter', function () {
      updateKnowledgeFeatured($('#m-86b38 .m-fc733').closest('.m-ae851'));
    });

    $('#m-86b38 .m-ae851').on('mouseenter', function () {
      updateKnowledgeFeatured($(this));
    });

    // Reset justLoaded on mouse move
    $(document).on('mousemove', function () {
      justLoaded = false;
    });

    // Set justLoaded to true when clicking on a navigation item
    $('.header .nav>ul>li>a').on('click', function () {
      justLoaded = true;
    });

    // Handle back/forward navigation
    $(window).on('popstate', function () {
      justLoaded = true;
    });



  }

  // ---- Mobile / tablet Products accordion (<=1100px), built from the desktop panel's links so both share one
  // source (scripts/catalogue_menu.py). Every level is a <button aria-expanded>; only grade/page rows are links,
  // so expanding never navigates. One branch per level stays open to keep the list short.
  (function () {
    var $host = $('#m-aad90'), $panel = $('#m-8a881.mm-products');
    if (!$host.length || !$panel.length || $host.children('.mm-m-list').length) return;
    var n = 0, MOBILE = function () { return window.innerWidth <= 1100; };

    function list(level, items) {
      var $ul = $('<ul class="mm-m-list" hidden></ul>').addClass('mm-m-lv' + level).attr('id', 'mm-m-' + (n++));
      $.each(items, function (_, it) { $ul.append(it); });
      return $ul;
    }
    function link(text, href, cls) {
      return $('<li></li>').append($('<a class="mm-m-link"></a>').addClass(cls || '').attr('href', href).text(text));
    }
    function branch(text, level, items) {
      var $ul = list(level, items);
      var $b = $('<button type="button" class="mm-m-btn" aria-expanded="false"></button>').attr('aria-controls', $ul.attr('id')).text(text);
      return $('<li class="mm-m-has"></li>').append($b, $ul);
    }
    var cats = [link('All products', $host.children('a').attr('href') || '/products/', 'mm-m-all')];
    $panel.find('.m-ae851').each(function () {
      var $a = $(this).children('a'), name = $.trim($a.text()), items = [link('View all ' + name, $a.attr('href'), 'mm-m-all')];
      $(this).children('ul').children('li').each(function () {
        var $li = $(this);
        if ($li.hasClass('mm-sub')) {
          var $h = $li.children('.mm-sub-a'), sub = $.trim($h.find('.mm-sub-t').text()), kids = [];
          if ($h.attr('href')) kids.push(link('View all ' + sub, $h.attr('href'), 'mm-m-all'));
          $li.children('.mm-l3').children('.m-8d20a:not(.mm-viewall)').each(function () {
            var $g = $(this).children('a'); kids.push(link($.trim($g.text()), $g.attr('href')));
          });
          items.push(branch(sub, 3, kids));
        } else if ($li.hasClass('m-8d20a') && !$li.hasClass('mm-viewall')) {
          var $g = $li.children('a'); items.push(link($.trim($g.text()), $g.attr('href')));
        }
      });
      cats.push(items.length > 1 ? branch(name, 2, items) : link(name, $a.attr('href')));
    });
    var $root = list(1, cats).attr('id', 'mm-m-root');
    var $top = $host.children('a');
    $host.addClass('mm-m-host').append($root);

    function setOpen($btn, $ul, open) {
      $btn.attr('aria-expanded', open ? 'true' : 'false');
      $ul.prop('hidden', !open);
      if (!open) $ul.find('.mm-m-btn[aria-expanded="true"]').each(function () { setOpen($(this), $('#' + $(this).attr('aria-controls')), false); });
    }
    function setRoot(open) {
      setOpen($top, $root, open);
      $host.toggleClass('mm-m-open', open);
      $('.nav').toggleClass('mm-m-wide', open);
    }
    function syncTop() {
      if (MOBILE()) $top.attr({ 'aria-controls': 'mm-m-root', 'aria-expanded': $host.hasClass('mm-m-open') ? 'true' : 'false' });
      else { setRoot(false); }
    }
    syncTop();
    $(window).on('resize', syncTop);

    $top.on('click', function (e) {
      if (!MOBILE()) return;
      e.preventDefault();
      e.stopPropagation();
      setRoot(!$host.hasClass('mm-m-open'));
    });
    $root.on('click', '.mm-m-btn', function (e) {
      e.preventDefault();
      e.stopPropagation();
      var $b = $(this), open = $b.attr('aria-expanded') !== 'true';
      $b.parent().siblings('.mm-m-has').children('.mm-m-btn[aria-expanded="true"]').each(function () {
        setOpen($(this), $(this).next('ul'), false);
      });
      setOpen($b, $b.next('ul'), open);
      if (open && this.scrollIntoView) this.scrollIntoView({ block: 'nearest' });
    });
    // Escape inside the accordion closes the innermost open level and returns focus to its toggle.
    $root.on('keydown', function (e) {
      if (e.key !== 'Escape') return;
      var $ul = $(e.target).closest('ul.mm-m-list'), $b = $ul.is($root) ? $top : $ul.prev('.mm-m-btn');
      if ($ul.is($root)) setRoot(false); else setOpen($b, $ul, false);
      $b.trigger('focus');
      e.stopPropagation();
    });
  })();

});
