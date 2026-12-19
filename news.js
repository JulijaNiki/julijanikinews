const julijaNikiNews = [
  {
    "date": 1797638400, // 19 Dec 2026
    "type": "news",
    "html": "<li class=\"news__item social__item\"><div class=\"container social__item__block inview__animate\"><div class=\"news__item__image social__item__image\"><div class=\"lazy__load__img cover\"><img class=\"fit\" src=\"/_site/data/images/news/rdc-2026.jpg\" loading=\"lazy\" alt=\"RDC 2026\" /></div></div><div class=\"news__item__content social__item__content\"><div class=\"news__item__date social__item__date\">19 Dec 2026</div><h4 class=\"news__item__title\">RDC Recap &amp; What's Next</h4><div class=\"news__item__intro social__item__intro\"><p>Catch up on the latest highlights from the Roblox Developers Conference (RDC), creator announcements, and how they tie into upcoming JulijaNiki projects and tracks.&nbsp;</p></div><a class=\"social__item__link reset__a\" href=\"/news/?pid=24&nid=1&storyid=101\" title=\"See Full Story\">Read More <i class=\"fas fa-plus\"></i></a></div></div></li>",
    "priority": true
  },
  {
    "date": 1796860800, // 10 Dec 2026
    "type": "news",
    "html": "<li class=\"news__item social__item\"><div class=\"container social__item__block inview__animate\"><div class=\"news__item__image social__item__image\"><div class=\"lazy__load__img cover\"><img class=\"fit\" src=\"/_site/data/images/news/baldi-plus-update.jpg\" loading=\"lazy\" alt=\"Baldi's Basics Plus\" /></div></div><div class=\"news__item__content social__item__content\"><div class=\"news__item__date social__item__date\">10 Dec 2026</div><h4 class=\"news__item__title\">Baldi's Basics Plus: Modding &amp; Dev News</h4><div class=\"news__item__intro social__item__intro\"><p>We're diving into the newest Baldi's Basics Plus developments, custom mod ideas, and behind-the-scenes progress from the JulijaNiki workshop.&nbsp;</p></div><a class=\"social__item__link reset__a\" href=\"/news/?pid=24&nid=1&storyid=102\" title=\"See Full Story\">Read More <i class=\"fas fa-plus\"></i></a></div></div></li>",
    "priority": false
  },
  {
    "date": 1795996800, // 30 Nov 2026
    "type": "news",
    "html": "<li class=\"news__item social__item\"><div class=\"container social__item__block inview__animate\"><div class=\"news__item__image social__item__image\"><div class=\"lazy__load__img cover\"><img class=\"fit\" src=\"/_site/data/images/news/school-update-autumn.jpg\" loading=\"lazy\" alt=\"School Updates\" /></div></div><div class=\"news__item__content social__item__content\"><div class=\"news__item__date social__item__date\">30 Nov 2026</div><h4 class=\"news__item__title\">End-of-Term School Updates &amp; Notices</h4><div class=\"news__item__intro social__item__intro\"><p>Keep up to date with the latest school announcements, upcoming events, and seasonal highlights as we wrap up the autumn term.&nbsp;</p></div><a class=\"social__item__link reset__a\" href=\"/news/?pid=24&nid=1&storyid=103\" title=\"See Full Story\">Read More <i class=\"fas fa-plus\"></i></a></div></div></li>",
    "priority": false
  },
  {
    "date": 1794614400, // 14 Nov 2026
    "type": "news",
    "html": "<li class=\"news__item social__item\"><div class=\"container social__item__block inview__animate\"><div class=\"news__item__image social__item__image\"><div class=\"lazy__load__img cover\"><img class=\"fit\" src=\"http://127.0.0.1:5500/_site/images/design/thumbnail.jpg\" loading=\"lazy\" alt=\"JulijaNiki News\" /></div></div><div class=\"news__item__content social__item__content\"><div class=\"news__item__date social__item__date\">14 Nov 2026</div><h4 class=\"news__item__title\">Welcome to JulijaNiki News!</h4><div class=\"news__item__intro social__item__intro\"><p>Your new hub for RDC talks, Baldi's Basics Plus &amp; gaming coverage, school updates, and retro computing news—all powered by our new JS feed.&nbsp;</p></div><a class=\"social__item__link reset__a\" href=\"/news/?pid=24&nid=1&storyid=104\" title=\"See Full Story\">Read More <i class=\"fas fa-plus\"></i></a></div></div></li>",
    "priority": false
  }
];

function createNewsItem({ id, dateStr, timestamp, title, description, image, link, priority = false }) {
  const unixDate = timestamp || Math.floor(new Date(dateStr).getTime() / 1000);
  const href = link || `/news/?pid=24&nid=1&storyid=${id}`;

  return {
    date: unixDate,
    type: "news",
    priority: priority,
    html: `<li class="news__item social__item"><div class="container social__item__block inview__animate"><div class="news__item__image social__item__image"><div class="lazy__load__img cover"><img class="fit" src="${image}" loading="lazy" alt="${title}" /></div></div><div class="news__item__content social__item__content"><div class="news__item__date social__item__date">${dateStr}</div><h4 class="news__item__title">${title}</h4><div class="news__item__intro social__item__intro"><p>${description}&nbsp;</p></div><a class="social__item__link reset__a" href="${href}" title="See Full Story">Read More <i class="fas fa-plus"></i></a></div></div></li>`
  };
}

function renderJulijaNikiNews(containerSelector, items = julijaNikiNews) {
  const container = document.querySelector(containerSelector);
  if (!container) return;

  const sorted = items.slice().sort(function (a, b) {
    if (a.priority !== b.priority) return b.priority - a.priority;
    return b.date - a.date;
  });

  container.innerHTML = sorted.map(function (item) {
    return item.html;
  }).join("");
}