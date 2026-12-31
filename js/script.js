    const DEFAULT_IMAGES = {
      portrait: './images/Hero.jpg',
      'proj-nyc': './images/nyz.png',
      'proj-airbnb': './images/airbnb.jpg',
      'proj-retail': './images/retail.png'
    };


    const PROJECTS = [
      {
        id: 'proj-nyc',
        categoryLabel: 'AWS & Airflow Medallion',
        filename: 'nyc_taxi_glue_dag.sql',
        title: 'NYC Taxi Data Engineering Pipeline',
        summary: 'End-to-end AWS and Apache Airflow pipeline using Medallion Architecture (Bronze, Silver, Gold) with PySpark Glue ETL jobs and Athena SQL.',
        stack: ['AWS S3', 'AWS Glue', 'PySpark', 'Apache Airflow', 'Athena'],
        githubUrl: 'https://github.com/HariHaran-2407/nyc-taxi-data-engineering',
        highlights: [
          'Built PySpark Glue ETL jobs for Yellow Taxi, Green Taxi, and FHV datasets in Amazon S3.',
          'Cataloged Silver and Gold layers via AWS Glue Crawlers and Data Catalog.',
          'Created fact_taxi_trip, fact_fhv_trip, dim_zone, and dim_date for analytical reporting.',
        ],
        code: `SELECT
  pickup_zone_id,
  COUNT(*) AS total_trips,
  ROUND(SUM(total_amount), 2) AS gross_revenue
FROM gold.fact_taxi_trip
GROUP BY pickup_zone_id;`,
      },
      {
        id: 'proj-airbnb',
        categoryLabel: 'Snowflake & dbt Core',
        filename: 'airbnb_dbt_snapshots.yml',
        title: 'Airbnb Data Engineering Pipeline',
        summary: 'Loaded S3 CSV data into Snowflake using COPY INTO, with incremental dbt Core models, SCD Type 2 snapshots, Jinja macros, and OBT.',
        stack: ['Snowflake', 'dbt Core', 'Jinja', 'AWS S3', 'SQL'],
        githubUrl: 'https://github.com/HariHaran-2407/Airbnb_Snowflake_DBT_Data_Engineer_Project/tree/main',
        highlights: [
          'Loaded S3 CSV data into Snowflake using COPY INTO, with incremental dbt Core models, SCD Type 2 snapshots, Jinja macros, and One Big Table (OBT) modeling.',
          'Configured external stages, file formats, and COPY INTO for Snowflake ingestion.',
          'Implemented incremental Bronze/Silver models and dbt snapshots for SCD Type 2 history.',
          'Added Jinja price-categorization macros, loop-driven OBT, and ephemeral Gold models.',
        ],
        code: `models:
  - name: obt_listings
    config:
      materialized: table`,
      },
      {
        id: 'proj-retail',
        categoryLabel: 'AWS, Databricks & Airflow',
        filename: 'retail_delta_airflow_dag.py',
        title: 'Retail Orders Data Platform',
        summary: 'Medallion Delta Lake platform on AWS and Databricks orchestrated by Airflow DAGs with Databricks Jobs REST API polling.',
        stack: ['Databricks', 'Delta Lake', 'PySpark', 'Airflow', 'REST API'],
        githubUrl: 'https://github.com/HariHaran-2407/Retail-Orders-ETL-Pipeline-using-Airflow-and-AWS',
        highlights: [
          'Converted raw CSV files into partitioned Delta Lake tables in Amazon S3.',
          'Integrated Databricks Jobs REST API with job-status polling and dependency handling.',
          'Published Gold-layer fact_sales and aggregated tables for Athena analysis.',
        ],
        code: `with DAG("retail_orders_delta_platform", schedule_interval="@daily", catchup=False) as dag:
    ingest = BashOperator(task_id="glue_ingest", bash_command="python glue_ingest.py")
    delta = BashOperator(task_id="databricks_job", bash_command="python trigger_databricks_job.py")
    ingest >> delta`,
      },
    ];

      const SKILLS = [
        { group: 'Languages & Querying', items: ['Python', 'SQL', 'MySQL', 'Oracle SQL'] },
        { group: 'Data Engineering & ETL', items: ['ETL / ELT Pipelines', 'Informatica', 'Apache Spark', 'PySpark', 'REST API Integration'] },
        { group: 'Cloud & Data Platforms', items: ['AWS S3', 'AWS Glue', 'Glue Crawlers', 'Athena', 'Databricks', 'GCS', 'BigQuery'] },
        { group: 'Snowflake', items: ['Snowsight', 'Virtual Warehouses', 'External Stages', 'File Formats', 'COPY INTO'] },
        { group: 'dbt Core', items: ['Incremental Models', 'Snapshots (SCD Type 2)', 'Jinja Macros'] },
        { group: 'Orchestration', items: ['Apache Airflow','DAG Development'] },
        { group: 'Version Control', items: ['Git', 'GitHub'] },
        { group: 'Modeling & DevOps', items: ['Star Schema', 'Medallion Architecture', 'Data Reconciliation', 'PuTTY', 'WinSCP'] },
      ];

    const CERTS = [
      { issuer: 'AWS', title: 'AWS Certified: Data Engineer - Associate', meta: 'Cloud Data Engineering', url: 'https://drive.google.com/file/d/1nNrUhJLgD__HdacrNyIvXIhMtG7SxQXx/view' },
      { issuer: 'Microsoft', title: 'Microsoft Certified: Azure Data Fundamentals', meta: 'DP-900', url: 'https://learn.microsoft.com/api/credentials/share/en-us/HariharanThangarasu-5136/407AD5E8DEB6A12B?sharingId=8B54BA5A16FB4BE4' },
      { issuer: 'Microsoft', title: 'Microsoft Certified: Azure Fundamentals', meta: 'AZ-900', url: 'https://learn.microsoft.com/api/credentials/share/en-us/HariharanThangarasu-5136/568D3B3BD4005667?sharingId=8B54BA5A16FB4BE4' },
      { issuer: 'Microsoft', title: 'Microsoft Certified: Power Platform Foundations', meta: 'PL-900', url: 'https://learn.microsoft.com/en-us/users/hariharanthangarasu-5136/credentials/89d6ea0020b74929' },
      { issuer: 'HackerRank', title: 'SQL Certificate (Advanced)', meta: 'Advanced SQL', url: 'https://www.hackerrank.com/certificates/219010344f36' },
      { issuer: 'HackerRank', title: 'SQL Certificate (Intermediate)', meta: 'Joins, Aggregations & Querying', url: 'https://www.hackerrank.com/certificates/c9d6fa4910bb' },
      { issuer: 'HackerRank', title: 'SQL Certificate (Basic)', meta: 'SQL Foundations', url: 'https://www.hackerrank.com/certificates/0cd37c21fea8' },
    ];

    const CERT_LOGOS = {
      AWS: `
        <span class="cert-logo cert-logo--aws" role="img" aria-label="Amazon Web Services">
          <span class="cert-logo-mark">aws</span>
          <span class="cert-logo-name">Amazon Web Services</span>
        </span>`,
      Microsoft: `
        <span class="cert-logo cert-logo--microsoft" role="img" aria-label="Microsoft">
          <span class="cert-logo-icon cert-logo-icon--microsoft" aria-hidden="true">
            <i></i><i></i><i></i><i></i>
          </span>
          <span class="cert-logo-name">Microsoft</span>
        </span>`,
      HackerRank: `
        <span class="cert-logo cert-logo--hackerrank" role="img" aria-label="HackerRank">
          <span class="cert-logo-icon cert-logo-icon--hackerrank" aria-hidden="true">H</span>
          <span class="cert-logo-name">HackerRank</span>
        </span>`,
    };

    function getStoredImage(key) {
      return localStorage.getItem(`ht_portfolio_${key}`) || DEFAULT_IMAGES[key];
    }

    let toastTimer;
    function showToast(message) {
      const toast = document.getElementById('toast');
      if (!toast) return;
      toast.textContent = message;
      toast.classList.remove('opacity-0', 'translate-y-4');
      toast.classList.add('opacity-100', 'translate-y-0');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => {
        toast.classList.add('opacity-0', 'translate-y-4');
        toast.classList.remove('opacity-100', 'translate-y-0');
      }, 2200);
    }

    function copyText(text, successMsg) {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand('copy');
        showToast(successMsg);
      } finally {
        document.body.removeChild(textarea);
      }
    }

    function renderProjects() {
      const grid = document.getElementById('projectsGrid');
      if (!grid) return;

      grid.innerHTML = PROJECTS.map((p) => `
        <article class="glass-card flex h-full flex-col overflow-hidden">
          <div class="flex items-center justify-between border-b border-chestnut-200/80 bg-chestnut-50 px-4 py-2.5">
            <div class="flex items-center gap-1.5">
              <span class="h-2 w-2 rounded-full bg-chestnut-400"></span>
              <span class="h-2 w-2 rounded-full bg-chestnut-300"></span>
              <span class="h-2 w-2 rounded-full bg-chestnut-200"></span>
            </div>
            <span class="font-mono text-[11px] font-medium text-chestnut-700">${p.filename}</span>
          </div>

          <div class="flex flex-1 flex-col p-5">
            <span class="inline-flex w-fit rounded-full border border-chestnut-200 bg-chestnut-50 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-chestnut-700">${p.categoryLabel}</span>
            <h3 class="mt-2.5 text-lg font-bold text-chestnut-950">${p.title}</h3>
            <p class="mt-2 flex-1 text-sm leading-relaxed text-chestnut-800">${p.summary}</p>
            <div class="mt-4 flex flex-wrap gap-1.5">
              ${p.stack.map((s) => `<span class="rounded-full border border-chestnut-200/80 bg-chestnut-50 px-2.5 py-1 font-mono text-[11px] font-medium text-chestnut-800">${s}</span>`).join('')}
            </div>
            <div class="mt-5 flex flex-wrap items-center gap-2 border-t border-chestnut-200/80 pt-4">
              <button type="button" data-project-id="${p.id}" class="open-bp-btn btn-primary flex-1 rounded-full px-4 py-2 text-xs font-semibold">
                View Architecture & SQL
              </button>
              <a href="${p.githubUrl}" target="_blank" rel="noopener noreferrer" class="github-link-button inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold">
                <svg class="h-4 w-4" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                  <path fill-rule="evenodd" d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82a7.65 7.65 0 0 1 4 0c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8Z" clip-rule="evenodd" />
                </svg>
                GitHub
              </a>
            </div>
          </div>
        </article>
      `).join('');

      grid.querySelectorAll('.open-bp-btn').forEach((btn) => {
        btn.addEventListener('click', () => openBlueprintModal(btn.dataset.projectId));
      });
    }

    function renderSkills() {
      const grid = document.getElementById('skillsGrid');
      if (!grid) return;
      grid.innerHTML = SKILLS.map((s) => `
        <div class="reveal glass-card p-5">
          <h3 class="text-sm font-bold text-chestnut-950">${s.group}</h3>
          <div class="skill-pill-list mt-3.5 flex flex-wrap gap-2">
            ${s.items.map((item) => `<span class="skill-pill">${item}</span>`).join('')}
          </div>
        </div>
      `).join('');
    }

    function renderCerts() {
      const grid = document.getElementById('certsGrid');
      if (!grid) return;
      grid.innerHTML = CERTS.map((c) => `
        <a class="reveal glass-card" href="${c.url}" target="_blank" rel="noopener noreferrer" aria-label="View ${c.title} certificate (opens in a new tab)">
          <h3>${c.title}</h3>
          <p>${c.meta}</p>
          ${CERT_LOGOS[c.issuer]}
        </a>
      `).join('');
    }

    function initializeMetricCounters() {
      const metrics = document.querySelectorAll('.hero-metric-value[data-count]');
      const formatter = new Intl.NumberFormat(undefined, { notation: 'compact', maximumFractionDigits: 1 });
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const duration = 1600;

      const setFinalValue = (metric) => {
        const target = Number(metric.dataset.count);
        metric.textContent = `${formatter.format(target)}${metric.dataset.suffix || ''}`;
      };

      if (prefersReducedMotion || !('IntersectionObserver' in window)) {
        metrics.forEach(setFinalValue);
        return;
      }

      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const metric = entry.target;
          const target = Number(metric.dataset.count);
          const suffix = metric.dataset.suffix || '';
          const startTime = performance.now();

          const updateCounter = (now) => {
            const progress = Math.min((now - startTime) / duration, 1);
            const easedProgress = 1 - ((1 - progress) ** 3);
            const currentValue = Math.round(target * easedProgress);
            metric.textContent = `${formatter.format(currentValue)}${progress === 1 ? suffix : ''}`;

            if (progress < 1) {
              window.requestAnimationFrame(updateCounter);
            }
          };

          metric.textContent = '0';
          window.requestAnimationFrame(updateCounter);
          observer.unobserve(metric);
        });
      }, { threshold: 0.5 });

      metrics.forEach((metric) => observer.observe(metric));
    }

    let currentZoom = 1;
    function setZoom(z) {
      currentZoom = Math.min(2.2, Math.max(0.6, z));
      const img = document.getElementById('bpImage');
      const resetBtn = document.getElementById('zoomResetBtn');
      if (img) img.style.transform = `scale(${currentZoom})`;
      if (resetBtn) resetBtn.textContent = `${Math.round(currentZoom * 100)}%`;
    }

    function syncBlueprintTabHeight() {
      const modal = document.getElementById('blueprintModal');
      const stage = document.getElementById('blueprintTabStage');
      const contents = ['tabArchContent', 'tabExplanationContent', 'tabCodeContent']
        .map((id) => document.getElementById(id))
        .filter(Boolean);
      if (!modal || modal.classList.contains('hidden') || !stage || contents.length !== 3) return;

      stage.style.height = '';
      const height = Math.max(...contents.map((content) => {
        const wasHidden = content.classList.contains('hidden');
        if (wasHidden) content.classList.remove('hidden');
        const contentHeight = content.offsetHeight;
        if (wasHidden) content.classList.add('hidden');
        return contentHeight;
      }));
      if (height > 0) stage.style.height = `${height}px`;
    }

    function switchBpTab(tab) {
      const tabs = [
        { name: 'arch', button: 'tabArchBtn', content: 'tabArchContent' },
        { name: 'explanation', button: 'tabExplanationBtn', content: 'tabExplanationContent' },
        { name: 'code', button: 'tabCodeBtn', content: 'tabCodeContent' },
      ];
      const activeClass = 'btn-brown inline-flex h-10 w-full items-center justify-center rounded-full px-3 py-1.5 text-center text-xs font-semibold leading-tight';
      const inactiveClass = 'inline-flex h-10 w-full items-center justify-center rounded-full bg-white px-3 py-1.5 text-center text-xs font-semibold leading-tight text-chestnut-800 hover:bg-chestnut-100';

      tabs.forEach(({ name, button, content }) => {
        const isActive = tab === name;
        document.getElementById(content)?.classList.toggle('hidden', !isActive);
        const tabButton = document.getElementById(button);
        if (tabButton) tabButton.className = isActive ? activeClass : inactiveClass;
      });
      const zoomControls = document.getElementById('zoomControls');
      zoomControls?.classList.toggle('invisible', tab !== 'arch');
      zoomControls?.classList.toggle('pointer-events-none', tab !== 'arch');
    }

    function openBlueprintModal(projectId) {
      const proj = PROJECTS.find((p) => p.id === projectId);
      if (!proj) return;
      document.getElementById('bpCategory').textContent = proj.categoryLabel;
      document.getElementById('bpTitle').textContent = proj.title;
      document.getElementById('bpGithubLink').href = proj.githubUrl;
      document.getElementById('blueprintTabStage').style.height = '';
      document.getElementById('bpImage').src = getStoredImage(proj.id);
      document.getElementById('bpFilename').textContent = proj.filename;
      document.getElementById('bpCode').textContent = proj.code;
      document.getElementById('bpHighlights').innerHTML = proj.highlights.map((h) => `<li>${h}</li>`).join('');
      setZoom(1);
      switchBpTab('arch');
      const modal = document.getElementById('blueprintModal');
      modal?.classList.remove('hidden');
      modal?.classList.add('flex');
      window.requestAnimationFrame(syncBlueprintTabHeight);
    }

    function closeAllModals() {
      const modal = document.getElementById('blueprintModal');
      modal?.classList.add('hidden');
      modal?.classList.remove('flex');
    }

    document.addEventListener('DOMContentLoaded', () => {
      document.getElementById('yearSpan').textContent = new Date().getFullYear();
      const heroPortrait = document.getElementById('heroPortrait');
      if (heroPortrait) heroPortrait.src = DEFAULT_IMAGES.portrait;

      renderProjects();
      renderSkills();
      renderCerts();
      initializeMetricCounters();

      const heroSection = document.querySelector('main#top > section:first-child');
      const nav = document.querySelector('.glass-nav');
      const trail = document.getElementById('rocketTrailPath');
      const trailSvg = trail?.ownerSVGElement;
      const rocket = document.getElementById('rocketDoodle');
      const rocketLayer = trail?.closest('.rocket-doodle-layer');
      let rocketScrollMarks = [];
      const getMaxScroll = () => Math.max(
        0,
        Math.min(
          document.documentElement.scrollHeight - document.documentElement.clientHeight,
          Math.floor(document.body.getBoundingClientRect().height - document.documentElement.clientHeight),
        ),
      );
      const updateDoodlePath = () => {
        const name = document.querySelector('main#top h1');
        const headings = ['projects', 'experience', 'skills', 'certifications', 'contact']
          .map((id) => document.querySelector(`#${id} h2`))
          .filter(Boolean);
        if (!trail || !trailSvg || !rocket || !rocketLayer || !name || headings.length === 0) return;

        const doc = document.documentElement;
        const width = doc.clientWidth;
        const height = Math.max(doc.scrollHeight, document.body.scrollHeight);
        const maxScroll = getMaxScroll();
        const scrollTop = window.scrollY;
        const rocketRadius = Math.hypot(rocket.offsetWidth, rocket.offsetHeight) / 2;
        const rocketClearance = rocketRadius + 16;
        rocketLayer.style.height = `${height}px`;
        trailSvg.setAttribute('viewBox', `0 0 ${width} ${height}`);

        const clampX = (x) => Math.max(rocketRadius, Math.min(width - rocketRadius, x));
        const pageRect = (element, useTextBounds = false) => {
          let rect = element.getBoundingClientRect();
          if (useTextBounds) {
            const range = document.createRange();
            range.selectNodeContents(element);
            const textRect = range.getBoundingClientRect();
            if (textRect.width && textRect.height) rect = textRect;
          }
          const reveal = element.closest('.reveal');
          const transform = reveal ? getComputedStyle(reveal).transform : 'none';
          const revealOffsetY = transform === 'none' ? 0 : new DOMMatrixReadOnly(transform).m42;
          return {
            left: rect.left,
            right: rect.right,
            top: rect.top + scrollTop - revealOffsetY,
            bottom: rect.bottom + scrollTop - revealOffsetY,
            width: rect.width,
            height: rect.height,
          };
        };
        const nameRect = pageRect(name, true);
        const points = [{
          x: clampX(nameRect.right + rocketClearance),
          y: nameRect.top + nameRect.height / 2,
        }];
        const detours = [];
        const headingMarks = [];

        headings.forEach((heading, index) => {
          const rect = pageRect(heading, true);
          const section = heading.closest('section');
          const sectionRect = pageRect(section);
          const isContact = index === headings.length - 1;
          const isExperience = section.id === 'experience';
          const headingPoint = {
            x: clampX(rect.right + rocketClearance),
            y: rect.top + rect.height / 2 + (isExperience ? 12 : index % 2 === 0 ? (isContact ? 8 : 12) : -12),
          };
          const previous = points[points.length - 1];
          const detour = {
            x: width - rocketRadius,
            y: (previous.y + headingPoint.y) / 2,
          };
          detours.push(detour);
          points.push(detour, headingPoint);
          const anchorOffset = Number.parseFloat(getComputedStyle(section).scrollMarginTop) || 0;
          const anchorScrollTop = sectionRect.top - anchorOffset;
          const arrivalScrollTop = Math.max(0, Math.min(maxScroll, anchorScrollTop));
          headingMarks.push({
            pointIndex: points.length - 1,
            arrivalScrollTop,
          });
        });

        const pathPoints = points.map((point) => ({
          x: Math.max(12, Math.min(width - 12, point.x)),
          y: Math.max(12, Math.min(height - 12, point.y - 12)),
        }));
        const format = (value) => Number(value.toFixed(1));
        let pathData = `M ${format(pathPoints[0].x)} ${format(pathPoints[0].y)}`;
        const pathMarks = [{ scrollTop: 0, distance: 0 }];
        for (let index = 0; index < pathPoints.length - 1; index += 1) {
          const previousPoint = pathPoints[index - 1] || pathPoints[index];
          const startPoint = pathPoints[index];
          const endPoint = pathPoints[index + 1];
          const nextPoint = pathPoints[index + 2] || endPoint;
          const control1 = {
            x: startPoint.x + (endPoint.x - previousPoint.x) / 6,
            y: startPoint.y + (endPoint.y - previousPoint.y) / 6,
          };
          const control2 = {
            x: endPoint.x - (nextPoint.x - startPoint.x) / 6,
            y: endPoint.y - (nextPoint.y - startPoint.y) / 6,
          };
          pathData += ` C ${format(control1.x)} ${format(control1.y)}, ${format(control2.x)} ${format(control2.y)}, ${format(endPoint.x)} ${format(endPoint.y)}`;
          trail.setAttribute('d', pathData);
          headingMarks
            .filter((mark) => mark.pointIndex === index + 1)
            .forEach((mark) => {
              pathMarks.push({
                scrollTop: mark.arrivalScrollTop,
                distance: trail.getTotalLength(),
              });
            });
        }
        trail.setAttribute('d', pathData);
        pathMarks.push({ scrollTop: maxScroll, distance: trail.getTotalLength() });
        pathMarks.sort((a, b) => a.scrollTop - b.scrollTop);
        rocketScrollMarks = pathMarks.reduce((marks, mark) => {
          const previousMark = marks[marks.length - 1];
          if (previousMark && mark.scrollTop <= previousMark.scrollTop + 0.5) {
            previousMark.distance = mark.distance;
          } else {
            marks.push(mark);
          }
          return marks;
        }, []);

        const starLayer = document.getElementById('rocketTrailStars');
        if (starLayer) {
          starLayer.replaceChildren();
          detours.forEach(({ x, y }, index) => {
            const star = document.createElementNS('http://www.w3.org/2000/svg', 'path');
            const size = index % 2 === 0 ? 7 : 5;
            const starX = clampX(x + (index % 2 === 0 ? -14 : 14));
            const starY = Math.max(12, Math.min(height - 12, y));
            star.setAttribute('d', `M ${starX} ${starY - size} v ${size * 2} M ${starX - size} ${starY} h ${size * 2}`);
            starLayer.appendChild(star);
          });
        }
      };
      const updateScrollState = () => {
        if (heroSection && nav) {
          nav.classList.toggle('nav-visible', heroSection.getBoundingClientRect().bottom <= window.innerHeight * 0.5);
        }

        const doc = document.documentElement;
        const scrollableHeight = getMaxScroll();
        const scrollProgress = scrollableHeight > 0 ? doc.scrollTop / scrollableHeight : 0;
        const pct = scrollProgress * 100;
        const bar = document.getElementById('scrollProgress');
        if (bar) bar.style.width = `${Math.min(100, Math.max(0, pct))}%`;

        if (trail && rocket) {
          const pathLength = trail.getTotalLength();
          let distance = pathLength * scrollProgress;
          for (let index = 1; index < rocketScrollMarks.length; index += 1) {
            const before = rocketScrollMarks[index - 1];
            const after = rocketScrollMarks[index];
            if (doc.scrollTop <= after.scrollTop) {
              const interval = after.scrollTop - before.scrollTop;
              const amount = interval > 0 ? (doc.scrollTop - before.scrollTop) / interval : 1;
              distance = before.distance + (after.distance - before.distance) * Math.max(0, Math.min(1, amount));
              break;
            }
          }
          distance = Math.max(0, Math.min(pathLength, distance));
          const point = trail.getPointAtLength(distance);
          const previousPoint = trail.getPointAtLength(Math.max(0, distance - 1));
          const nextPoint = trail.getPointAtLength(Math.min(pathLength, distance + 1));
          const directionStart = scrollProgress >= 1 ? previousPoint : point;
          const directionEnd = scrollProgress >= 1 ? point : nextPoint;
          const angle = Math.atan2(
            directionEnd.y - directionStart.y,
            directionEnd.x - directionStart.x,
          ) * (180 / Math.PI) + 90;
          rocket.style.transform = `translate(${point.x}px, ${point.y}px) translate(-50%, -50%) rotate(${angle}deg)`;
        }

        const sections = ['projects', 'experience', 'skills', 'certifications', 'contact'];
        let current = '';
        sections.forEach((id) => {
          const el = document.getElementById(id);
          if (el && el.getBoundingClientRect().top <= 180) current = id;
        });
        document.querySelectorAll('.nav-link').forEach((a) => {
          a.classList.toggle('nav-active', a.dataset.nav === current);
        });
      };
      const refreshDoodleLayout = () => {
        updateDoodlePath();
        updateScrollState();
      };
      const scheduleDoodleLayout = () => {
        window.requestAnimationFrame(() => window.requestAnimationFrame(refreshDoodleLayout));
      };
      const doodleAnchorReveals = [
        document.querySelector('main#top h1')?.closest('.reveal'),
        ...['projects', 'experience', 'skills', 'certifications', 'contact']
          .map((id) => document.querySelector(`#${id} h2`)?.closest('.reveal')),
      ].filter(Boolean);
      doodleAnchorReveals.forEach((element) => {
        element.addEventListener('transitionend', (event) => {
          if (event.target === element && event.propertyName === 'transform') scheduleDoodleLayout();
        });
      });
      window.addEventListener('scroll', updateScrollState, { passive: true });
      window.addEventListener('resize', scheduleDoodleLayout);
      let doodlePageLoaded = document.readyState === 'complete';
      let doodleFontsReady = !document.fonts;
      let doodleRevealScheduled = false;
      const revealDoodleWhenReady = () => {
        if (!doodlePageLoaded || !doodleFontsReady || !rocketLayer || doodleRevealScheduled) return;
        doodleRevealScheduled = true;
        scheduleDoodleLayout();
        window.setTimeout(() => {
          refreshDoodleLayout();
          rocketLayer.classList.add('rocket-visible');
        }, 900);
      };
      window.addEventListener('load', () => {
        doodlePageLoaded = true;
        scheduleDoodleLayout();
        revealDoodleWhenReady();
      }, { once: true });
      if (document.fonts) {
        document.fonts.ready.then(() => {
          doodleFontsReady = true;
          scheduleDoodleLayout();
          revealDoodleWhenReady();
        });
      } else {
        revealDoodleWhenReady();
      }
      document.fonts?.addEventListener('loadingdone', scheduleDoodleLayout);
      updateDoodlePath();
      updateScrollState();

      const doodleLayoutObserver = new ResizeObserver(() => {
        scheduleDoodleLayout();
      });
      [
        document.body,
        document.querySelector('main#top h1'),
        ...['projects', 'experience', 'skills', 'certifications', 'contact']
          .map((id) => document.querySelector(`#${id} h2`)),
        document.getElementById('bottomDownloadResumeBtn'),
      ].filter(Boolean).forEach((element) => doodleLayoutObserver.observe(element));

      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.1 });
      document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

      const mobileMenu = document.getElementById('mobileMenu');
      document.getElementById('mobileMenuBtn')?.addEventListener('click', () => mobileMenu?.classList.toggle('hidden'));
      document.querySelectorAll('.mobile-nav-link').forEach((link) => link.addEventListener('click', () => mobileMenu?.classList.add('hidden')));

      const backToTopLink = document.querySelector('.back-to-top-wrap .site-footer-top');
      let scrollFrame = 0;
      let cancelTopScroll = () => {};
      backToTopLink?.addEventListener('click', (event) => {
        event.preventDefault();
        cancelTopScroll();
        if (window.location.hash !== '#top') {
          window.history.pushState(window.history.state, '', '#top');
        }

        const startY = window.scrollY;
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || startY === 0) {
          window.scrollTo(0, 0);
          return;
        }

        const root = document.documentElement;
        const previousScrollBehavior = root.style.scrollBehavior;
        const startTime = performance.now();
        const duration = Math.min(1300, Math.max(500, startY * 0.45));
        root.style.scrollBehavior = 'auto';

        const stopAnimation = () => {
          window.cancelAnimationFrame(scrollFrame);
          window.removeEventListener('wheel', stopAnimation);
          window.removeEventListener('touchstart', stopAnimation);
          window.removeEventListener('pointerdown', stopAnimation);
          window.removeEventListener('keydown', stopAnimation);
          root.style.scrollBehavior = previousScrollBehavior;
          cancelTopScroll = () => {};
        };
        const animateScroll = (now) => {
          const progress = Math.min(1, (now - startTime) / duration);
          const eased = progress < 0.5
            ? 4 * progress * progress * progress
            : 1 - Math.pow(-2 * progress + 2, 3) / 2;
          window.scrollTo(0, startY * (1 - eased));
          if (progress < 1) {
            scrollFrame = window.requestAnimationFrame(animateScroll);
          } else {
            stopAnimation();
          }
        };

        cancelTopScroll = stopAnimation;
        window.addEventListener('wheel', stopAnimation, { passive: true });
        window.addEventListener('touchstart', stopAnimation, { passive: true });
        window.addEventListener('pointerdown', stopAnimation, { passive: true });
        window.addEventListener('keydown', stopAnimation);
        scrollFrame = window.requestAnimationFrame(animateScroll);
      });

      document.getElementById('closeBpBtn')?.addEventListener('click', closeAllModals);

      document.getElementById('tabArchBtn')?.addEventListener('click', () => switchBpTab('arch'));
      document.getElementById('tabExplanationBtn')?.addEventListener('click', () => switchBpTab('explanation'));
      document.getElementById('tabCodeBtn')?.addEventListener('click', () => switchBpTab('code'));
      document.getElementById('zoomInBtn')?.addEventListener('click', () => setZoom(currentZoom + 0.2));
      document.getElementById('zoomOutBtn')?.addEventListener('click', () => setZoom(currentZoom - 0.2));
      document.getElementById('zoomResetBtn')?.addEventListener('click', () => setZoom(1));
      document.getElementById('bpImage')?.addEventListener('load', () => {
        window.requestAnimationFrame(syncBlueprintTabHeight);
      });
      window.addEventListener('resize', () => {
        window.requestAnimationFrame(syncBlueprintTabHeight);
      });

      document.getElementById('copyCodeBtn')?.addEventListener('click', () => copyText(document.getElementById('bpCode')?.textContent || '', 'Snippet copied!'));

      const blueprintModal = document.getElementById('blueprintModal');
      blueprintModal?.addEventListener('click', (e) => {
        if (e.target === blueprintModal) closeAllModals();
      });
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeAllModals();
      });
    });
