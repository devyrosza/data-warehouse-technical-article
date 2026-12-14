(function () {
  'use strict';

  /* ------------------------------------------------------------------------
     1. Dark / Light Theme Toggle
     ------------------------------------------------------------------------ */
  const THEME_KEY = 'den_theme';
  const rootEl = document.documentElement;
  const themeToggleBtn = document.getElementById('theme-toggle');

  function applyTheme(theme) {
    if (theme === 'dark') {
      rootEl.setAttribute('data-theme', 'dark');
    } else {
      rootEl.removeAttribute('data-theme');
    }
    if (themeToggleBtn) {
      const nextLabel = theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode';
      themeToggleBtn.setAttribute('aria-label', nextLabel);
      themeToggleBtn.setAttribute('title', nextLabel);
    }
  }

  const initialTheme = rootEl.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
  applyTheme(initialTheme);

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', function () {
      const isDark = rootEl.getAttribute('data-theme') === 'dark';
      const nextTheme = isDark ? 'light' : 'dark';
      applyTheme(nextTheme);
      try {
        localStorage.setItem(THEME_KEY, nextTheme);
      } catch (e) {
        // Ignore storage restrictions in private browsing
      }
    });
  }

  /* ------------------------------------------------------------------------
     2. Mobile Navigation Menu
     ------------------------------------------------------------------------ */
  const mobileMenuBtn = document.getElementById('mobile-menu-toggle');
  const primaryNav = document.getElementById('primary-nav');

  function closeMobileNav() {
    if (!primaryNav || !mobileMenuBtn) return;
    primaryNav.classList.remove('is-open');
    mobileMenuBtn.setAttribute('aria-expanded', 'false');
  }

  if (mobileMenuBtn && primaryNav) {
    mobileMenuBtn.addEventListener('click', function () {
      const willOpen = !primaryNav.classList.contains('is-open');
      primaryNav.classList.toggle('is-open', willOpen);
      mobileMenuBtn.setAttribute('aria-expanded', String(willOpen));
    });

    primaryNav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', closeMobileNav);
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') {
        closeMobileNav();
      }
    });
  }

  /* ------------------------------------------------------------------------
     3. Dynamic Reading Time Estimation (200 words/min)
     ------------------------------------------------------------------------ */
  const articleEl = document.getElementById('article');
  const readingTimeEl = document.getElementById('reading-time');

  if (articleEl && readingTimeEl) {
    const plainText = (articleEl.textContent || '').trim();
    const wordCount = plainText ? plainText.split(/\s+/).length : 0;
    const minutes = Math.max(1, Math.round(wordCount / 200));
    readingTimeEl.textContent = minutes + ' min read (' + wordCount.toLocaleString('en-US') + ' words)';
  }

  /* ------------------------------------------------------------------------
     4. Reading Progress Bar & Back-to-Top Button
     ------------------------------------------------------------------------ */
  const progressBar = document.getElementById('reading-progress-bar');
  const backToTopBtn = document.getElementById('back-to-top');
  let scrollTicking = false;

  function updateScrollUI() {
    const scrollTop = window.scrollY || document.documentElement.scrollTop || 0;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;

    if (progressBar) {
      progressBar.style.width = progress.toFixed(2) + '%';
    }
    if (backToTopBtn) {
      backToTopBtn.classList.toggle('is-visible', scrollTop > 450);
    }
    scrollTicking = false;
  }

  window.addEventListener(
    'scroll',
    function () {
      if (!scrollTicking) {
        window.requestAnimationFrame(updateScrollUI);
        scrollTicking = true;
      }
    },
    { passive: true }
  );

  updateScrollUI();

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ------------------------------------------------------------------------
     5. Table of Contents Generation & Active Section Scroll Spy
     ------------------------------------------------------------------------ */
  const tocListDesktop = document.getElementById('toc-list');
  const tocListMobile = document.getElementById('mobile-toc-list');
  const mobileTocDetails = document.getElementById('mobile-toc');
  const tocLinksById = new Map();

  if (articleEl && (tocListDesktop || tocListMobile)) {
    const headings = Array.from(articleEl.querySelectorAll('h2[id], h3[id]'));

    headings.forEach(function (heading) {
      const id = heading.getAttribute('id');
      const label = heading.getAttribute('data-toc-title') || heading.textContent.trim();
      const isSub = heading.tagName === 'H3';

      [tocListDesktop, tocListMobile].forEach(function (listEl) {
        if (!listEl) return;
        const li = document.createElement('li');
        li.className = 'toc-item';

        const a = document.createElement('a');
        a.href = '#' + id;
        a.textContent = label;
        a.className = 'toc-link' + (isSub ? ' toc-link--sub' : '');

        if (listEl === tocListMobile && mobileTocDetails) {
          a.addEventListener('click', function () {
            mobileTocDetails.removeAttribute('open');
          });
        }

        li.appendChild(a);
        listEl.appendChild(li);

        if (!tocLinksById.has(id)) {
          tocLinksById.set(id, []);
        }
        tocLinksById.get(id).push(a);
      });
    });

    let activeId = headings.length ? headings[0].id : null;

    function setActiveToc(id) {
      if (!id || !tocLinksById.has(id)) return;
      activeId = id;
      tocLinksById.forEach(function (links, key) {
        links.forEach(function (link) {
          link.classList.toggle('is-active', key === id);
        });
      });

      const desktopActive = tocListDesktop ? tocListDesktop.querySelector('.toc-link.is-active') : null;
      if (desktopActive && typeof desktopActive.scrollIntoView === 'function') {
        desktopActive.scrollIntoView({ block: 'nearest' });
      }
    }

    if (activeId) {
      setActiveToc(activeId);
    }

    if ('IntersectionObserver' in window && headings.length) {
      const visibleHeadings = new Set();
      const observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              visibleHeadings.add(entry.target.id);
            } else {
              visibleHeadings.delete(entry.target.id);
            }
          });

          if (visibleHeadings.size > 0) {
            const firstVisible = headings.find(function (h) {
              return visibleHeadings.has(h.id);
            });
            if (firstVisible) {
              setActiveToc(firstVisible.id);
            }
          }
        },
        {
          rootMargin: '-84px 0px -65% 0px',
          threshold: 0
        }
      );

      headings.forEach(function (h) {
        observer.observe(h);
      });
    }

    window.addEventListener(
      'scroll',
      function () {
        if (!headings.length) return;
        const nearBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40;
        if (nearBottom) {
          setActiveToc(headings[headings.length - 1].id);
        }
      },
      { passive: true }
    );
  }

  /* ------------------------------------------------------------------------
     6. Safe Single-Pass SQL Syntax Highlighter
     ------------------------------------------------------------------------ */
  function escapeHtml(text) {
    return text
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  const SQL_KEYWORDS = new Set([
    'SELECT', 'FROM', 'WHERE', 'GROUP', 'BY', 'ORDER', 'HAVING', 'LIMIT', 'OFFSET',
    'AS', 'WITH', 'JOIN', 'INNER', 'LEFT', 'RIGHT', 'FULL', 'OUTER', 'CROSS', 'ON',
    'AND', 'OR', 'NOT', 'IN', 'IS', 'NULL', 'TRUE', 'FALSE', 'CASE', 'WHEN', 'THEN',
    'ELSE', 'END', 'DISTINCT', 'UNION', 'ALL', 'CREATE', 'OR', 'REPLACE', 'TABLE',
    'VIEW', 'MATERIALIZED', 'PARTITION', 'CLUSTER', 'CLUSTERED', 'SORTKEY', 'DISTSTYLE',
    'DISTKEY', 'PRIMARY', 'KEY', 'FOREIGN', 'REFERENCES', 'OPTIONS', 'INSERT', 'INTO',
    'VALUES', 'UPDATE', 'SET', 'DELETE', 'MERGE', 'USING', 'MATCHED', 'OVER', 'ASC', 'DESC',
    'ROWS', 'BETWEEN', 'PRECEDING', 'FOLLOWING', 'CURRENT', 'ROW', 'QUALIFY', 'IF', 'EXISTS',
    'DROP', 'ALTER', 'ADD', 'DEFAULT', 'CONSTRAINT', 'INTERVAL', 'DAY', 'MONTH', 'YEAR'
  ]);

  const SQL_FUNCTIONS = new Set([
    'SUM', 'COUNT', 'AVG', 'MIN', 'MAX', 'COALESCE', 'NULLIF', 'CAST', 'SAFE_CAST',
    'DATE_TRUNC', 'DATE_SUB', 'CURRENT_DATE', 'CURRENT_TIMESTAMP', 'ROW_NUMBER',
    'RANK', 'DENSE_RANK', 'LAG', 'LEAD', 'ROUND', 'LOWER', 'UPPER', 'TRIM',
    'SAFE_DIVIDE', 'FARM_FINGERPRINT', 'SHA256', 'TO_HEX', 'CONCAT', 'EXTRACT',
    'GENERATE_DATE_ARRAY', 'FORMAT_DATE', 'PARSE_DATE', 'DATE', 'TIMESTAMP'
  ]);

  const SQL_TYPES = new Set([
    'INT64', 'INT', 'INTEGER', 'BIGINT', 'SMALLINT', 'NUMERIC', 'DECIMAL', 'FLOAT64',
    'STRING', 'VARCHAR', 'TEXT', 'BOOL', 'BOOLEAN', 'DATE', 'DATETIME', 'TIMESTAMP',
    'BYTES', 'ARRAY', 'STRUCT', 'JSON'
  ]);

  const TOKEN_REGEX = /(--[^\n]*|\/\*[\s\S]*?\*\/|'(?:''|[^'])*'|\b\d+(?:\.\d+)?\b|\b[A-Za-z_][A-Za-z0-9_]*\b)/g;

  function highlightSql(rawSql) {
    let result = '';
    let lastIndex = 0;
    TOKEN_REGEX.lastIndex = 0;
    let match;

    while ((match = TOKEN_REGEX.exec(rawSql)) !== null) {
      if (match.index > lastIndex) {
        result += escapeHtml(rawSql.slice(lastIndex, match.index));
      }
      const token = match[0];
      if (token.startsWith('--') || token.startsWith('/*')) {
        result += '<span class="tok-com">' + escapeHtml(token) + '</span>';
      } else if (token.startsWith("'")) {
        result += '<span class="tok-str">' + escapeHtml(token) + '</span>';
      } else if (/^\d/.test(token)) {
        result += '<span class="tok-num">' + escapeHtml(token) + '</span>';
      } else {
        const upper = token.toUpperCase();
        if (SQL_KEYWORDS.has(upper)) {
          result += '<span class="tok-kw">' + escapeHtml(token) + '</span>';
        } else if (SQL_FUNCTIONS.has(upper)) {
          result += '<span class="tok-fn">' + escapeHtml(token) + '</span>';
        } else if (SQL_TYPES.has(upper)) {
          result += '<span class="tok-type">' + escapeHtml(token) + '</span>';
        } else {
          result += escapeHtml(token);
        }
      }
      lastIndex = TOKEN_REGEX.lastIndex;
    }

    if (lastIndex < rawSql.length) {
      result += escapeHtml(rawSql.slice(lastIndex));
    }
    return result;
  }

  document.querySelectorAll('pre code.language-sql').forEach(function (codeEl) {
    const rawCode = codeEl.textContent || '';
    codeEl.dataset.rawCode = rawCode;
    codeEl.innerHTML = highlightSql(rawCode);
  });

  /* ------------------------------------------------------------------------
     7. Copy Button for Code Blocks
     ------------------------------------------------------------------------ */
  function fallbackCopy(text) {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    let ok = false;
    try {
      ok = document.execCommand('copy');
    } catch (e) {
      ok = false;
    }
    document.body.removeChild(textarea);
    return ok;
  }

  document.querySelectorAll('.code-block').forEach(function (block) {
    const copyBtn = block.querySelector('.copy-btn');
    const codeEl = block.querySelector('code');
    if (!copyBtn || !codeEl) return;

    const defaultHtml = copyBtn.innerHTML;
    let resetTimer = null;

    copyBtn.addEventListener('click', function () {
      const textToCopy = codeEl.dataset.rawCode !== undefined ? codeEl.dataset.rawCode : (codeEl.textContent || '');

      const showCopied = function () {
        if (resetTimer) clearTimeout(resetTimer);
        copyBtn.classList.add('is-copied');
        copyBtn.textContent = 'Copied!';
        resetTimer = setTimeout(function () {
          copyBtn.classList.remove('is-copied');
          copyBtn.innerHTML = defaultHtml;
        }, 2000);
      };

      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(textToCopy).then(showCopied).catch(function () {
          if (fallbackCopy(textToCopy)) showCopied();
        });
      } else if (fallbackCopy(textToCopy)) {
        showCopied();
      }
    });
  });
})();
