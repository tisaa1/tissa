const styles = [
  "https://fonts.googleapis.com/css2?family=Public+Sans:wght@300;400;500;600;700&display=swap",

  "https://fmipa.usu.ac.id/css/bootstrap.min.css",
  "https://fmipa.usu.ac.id/css/all.min.css",
  "https://fmipa.usu.ac.id/css/frontend.min.css",
  "https://fmipa.usu.ac.id/css/FMIPA/theme.min.css",
  "https://fmipa.usu.ac.id/css/utils/index.min.css",
  "https://fmipa.usu.ac.id/css/pages/index.min.css",
  "https://fmipa.usu.ac.id/css/sections/index.min.css",
  "https://fmipa.usu.ac.id/css/layouts/index.min.css",
  "https://fmipa.usu.ac.id/css/FASILKOMTI/theme.min.css",

  "https://fonts.googleapis.com/icon?family=Material+Icons",
  "https://fonts.googleapis.com/icon?family=Material+Icons+Outlined"
];

styles.forEach(href => {
  const link = document.createElement("link");
  link.rel = "stylesheet";
  link.href = href;
  document.head.appendChild(link);
});

(function () {
  const style = document.createElement("style");

  style.innerHTML = `
    :root {
      --navbar-height: 120px;
      --fmipa-green: #006b3c;
    }

    .navbarN,
    .navbarN-container {
      position: fixed !important;
      top: 0;
      left: 0;
      width: 100%;
      z-index: 99999;
      background: #fff;
    }

    /* ===== MENU UTAMA ===== */
    .navbarN-primary-links {
      display: flex;
      align-items: center;
      gap: 36px;
    }

    .navbarN-primary__link {
      position: relative;
      list-style: none;
    }

    .navbarN-primary__link > a {
      display: block;
      padding: 10px 4px;
      font-size: 16px;
      font-weight: 500;
      color: #000;
      text-decoration: none;
      white-space: nowrap;
    }

    .navbarN-primary__link > a:hover {
      color: var(--fmipa-green);
    }

    /* ===== DROPDOWN ===== */
    .navbarN-primary__link-children {
      position: absolute;
      top: calc(100% + 12px);
      left: 0;
      min-width: 260px;

      background: #fff;
      padding: 8px 0;
      list-style: none;

      border-radius: 6px;
      box-shadow: 0 8px 24px rgba(0,0,0,.12);

      opacity: 0;
      visibility: hidden;
      transform: translateY(10px);
      transition: all .25s ease;

      z-index: 99999;
    }

    .navbarN-primary__link:hover .navbarN-primary__link-children {
      opacity: 1;
      visibility: visible;
      transform: translateY(0);
    }

    /* ===== ITEM DROPDOWN ===== */
    .navbarN-primary__link-children li a {
      display: block;
      padding: 10px 20px;
      font-size: 14.5px;
      color: #333;
      text-decoration: none;
    }

    .navbarN-primary__link-children li a:hover {
      background: #f3f6f9;
      color: var(--fmipa-green);
    }

       .navbarN-primary-brand {
      display: flex;
      align-items: center;
      gap: 12px;
      text-decoration: none;
    }

      .navbarN-primary-brand__image img {
        width: 56px;
        height: auto;
      }

      .navbarN-primary-brand__text-name {
        font-size: 14px;
        font-weight: 600;
        line-height: 1.2;
      }

      .navbarN-primary-brand__text-shortname {
        font-size: 13px;
        font-weight: 700;
        color: #006633;
      }
  `;

  document.head.appendChild(style);
})();
