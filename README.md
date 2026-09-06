# better-scroll

<img src="https://dpubstatic.udache.com/static/dpubimg/t_L6vAgQ-E/logo.svg">

[![npm version](https://img.shields.io/npm/v/better-scroll.svg)](https://www.npmjs.com/package/better-scroll) [![downloads](https://img.shields.io/npm/dm/better-scroll.svg)](https://www.npmjs.com/package/better-scroll) [![Build Status](https://travis-ci.org/ustbhuangyi/better-scroll.svg?branch=master)](https://travis-ci.org/ustbhuangyi/better-scroll)  [![Package Quality](http://npm.packagequality.com/shield/better-scroll.svg)](http://packagequality.com/#?package=better-scroll) [![codecov.io](http://codecov.io/github/ustbhuangyi/better-scroll/coverage.svg?branch=master)](http://codecov.io/github/ustbhuangyi/better-scroll) [![Gitpod Ready-to-Code](https://img.shields.io/badge/Gitpod-Ready--to--Code-blue?logo=gitpod)](https://gitpod.io/from-referrer/)

[中文文档](https://github.com/ustbhuangyi/better-scroll/blob/master/README_zh-CN.md)

[1.x Docs](https://better-scroll.github.io/docs-v1/)

[2.x Docs](https://better-scroll.github.io/docs/en-US/)

[2.x Demo](https://better-scroll.github.io/examples/)

> **Note**: `1.x` is not maintained. please migrate your version as soon as possible

# Install

```bash
npm install better-scroll -S # install 2.x，with full-featured plugin.

npm install @better-scroll/core # only CoreScroll
```

```js
import BetterScroll from 'better-scroll'

let bs = new BetterScroll('.wrapper', {
  movable: true,
  zoom: true
})

import BScroll from '@better-scroll/core'

let bs = new BScroll('.wrapper', {})
```

# CDN

BetterScroll with full-featured plugin.

```html
<script src="https://unpkg.com/better-scroll@latest/dist/better-scroll.js"></script>

<!-- minify -->
<script src="https://unpkg.com/better-scroll@latest/dist/better-scroll.min.js"></script>
```

```js
let wrapper = document.getElementById("wrapper")
let bs = BetterScroll.createBScroll(wrapper, {})
```


Only CoreScroll

```html
<script src="https://unpkg.com/@better-scroll/core@latest/dist/core.js"></script>

<!-- minify -->
<script src="https://unpkg.com/@better-scroll/core@latest/dist/core.min.js"></script>
```

```js
let wrapper = document.getElementById("wrapper")
let bs = new BScroll(wrapper, {})
```

## What is BetterScroll ?

BetterScroll is a plugin which is aimed at solving scrolling circumstances on the mobile side (PC supported already). The core is inspired by the implementation of [iscroll](https://github.com/cubiq/iscroll), so the APIs of BetterScroll are compatible with iscroll on the whole. What's more, BetterScroll also extends some features and optimizes for performance based on iscroll.

BetterScroll is implemented with plain JavaScript, which means it's dependency free.

## Getting started

The most common application scenario of BetterScroll is list scrolling. Let's see its HTML:

```html
<div class="wrapper">
  <ul class="content">
    <li>...</li>
    <li>...</li>
    ...
  </ul>
  <!-- you can put some other DOMs here, it won't affect the scrolling
</div>
```

In the code above, BetterScroll is applied to the outer `wrapper` container, and the scrolling part is `content` element. Pay attention that BetterScroll handles the scroll of the first child element (content) of the container (`wrapper`) by default, which means other elements will be ignored. However, for BetterScroll v2.0.4, content can be specified through the `specifiedIndexAsContent` option. Please refer to the docs for details.

The simplest initialization code is as follow:

```javascript
import BScroll from '@better-scroll/core'
let wrapper = document.querySelector('.wrapper')
let scroll = new BScroll(wrapper)
```

BetterScroll provides a class whose first parameter is a plain DOM object when instantiated. Certainly, BetterScroll inside would try to use querySelector to get the DOM object.

## The principle of scrolling

Many developers have used BetterScroll, but the most common problem they have met is:

> I have initiated BetterScroll, but the content can't scroll.

The phenomenon is 'the content can't scroll' and we need to figure out the root cause. Before that, let's take a look at the browser's scrolling principle: everyone can see the browser's scroll bar. When the height of the page content exceeds the viewport height, the vertical scroll bar will appear; When the width of page content exceeds the viewport width, the horizontal bar will appear. That is to say, when the viewport can't display all the content, the browser would guide the user to scroll the screen with scroll bar to see the rest of content.

The principle of BetterScroll is samed as the browser. We can feel about this more obviously using a picture:

![布局](https://raw.githubusercontent.com/ustbhuangyi/better-scroll/master/packages/vuepress-docs/docs/.vuepress/public/assets/images/schematic.png)

The green part is the wrapper, also known as the parent container, which has **fixed height**. The yellow part is the content, which is **the first child element** of the parent container and whose height would grow with the size of its content. Then, when the height of the content doesn't exceed the height of the parent container, the content would not scroll. Once exceeded, the content can be scrolled. That is the principle of BetterScroll.

## Plugins

Enhance the ability of BetterScroll core scroll through plugins, such as

```js
import BScroll from '@better-scroll/core'
import PullUp from '@better-scroll/pull-up'

let bs = new BScroll('.wrapper', {
  pullUpLoad: true
})
```

Please see for details, [Plugins](https://better-scroll.github.io/docs/en-US/plugins/).

## Using BetterScroll with MVVM frameworks

I wrote an article [When BetterScroll meets Vue](https://zhuanlan.zhihu.com/p/27407024) (in Chinese). I also hope that developers can contribute to share the experience of using BetterScroll with other frameworks.

A fantastic mobile ui lib implement by Vue: [cube-ui](https://github.com/didi/cube-ui/)

## Contributing

### Online one-click setup

You can use Gitpod(An Online Open Source VS Code like IDE which is free for Open Source) for contributing. With a single click it will launch a workspace and automatically:

- clone the `better-scroll` repo.
- install all of the dependencies.
- run `yarn vue:dev`,
- run `yarn docs:build` and `yarn docs:dev`.

[![Open in Gitpod](https://gitpod.io/button/open-in-gitpod.svg)](https://gitpod.io/from-referrer/)

## Using BetterScroll in the real project

If you want to learn how to use BetterScroll in the real project，you can learn my two practical courses(in Chinese)。

[High imitating starvation takeout practical course base on Vue.js](https://coding.imooc.com/class/74.html)

[Project demo address](http://ustbhuangyi.com/sell/)

![QR Code](https://qr.api.cli.im/qr?data=http%253A%252F%252Fustbhuangyi.com%252Fsell%252F%2523%252Fgoods&level=H&transparent=false&bgcolor=%23ffffff&forecolor=%23000000&blockpixel=12&marginblock=1&logourl=&size=280&kid=cliim&key=686203a49c4613080b5b3004323ff977)

[Music App advanced practical course base on Vue.js](http://coding.imooc.com/class/107.html)

[Project demo address](http://ustbhuangyi.com/music/)

![QR Code](https://qr.api.cli.im/qr?data=http%253A%252F%252Fustbhuangyi.com%252Fmusic%252F&level=H&transparent=false&bgcolor=%23ffffff&forecolor=%23000000&blockpixel=12&marginblock=1&logourl=&size=280&kid=cliim&key=731bbcc2b490454d2cc604f98539952c)


## 🌐 Web Resources & Interactive Index
- [MY PERFECT YEAR PLANNER](https://theskillquest.pages.dev/my-perfect-year-planner.html)
- [FACE CHANGES](https://esskillcrafts.pages.dev/face-changes.html)
- [AIRPORT SECURITY](https://studyplaying.github.io/airport-security.html)
- [TAIL GUN CHARLIE](https://studyplaying.github.io/tail-gun-charlie.html)
- [SUPER KID ADVENTURE](https://studyplayings.web.app/super-kid-adventure.html)
- [CATEGORY PUZZLE 2](https://learnquester.github.io/category-puzzle-2.html)
- [MIRROR SHAPE](https://studyplayings.pages.dev/mirror-shape.html)
- [SHELF SWEEP](https://learnquester.github.io/shelf-sweep.html)
- [INDEX11](https://learnquester.github.io/index11.html)
- [SQUID ESCAPE BUT BLOCKWORLD](https://learnquester.pages.dev/squid-escape-but-blockworld.html)
- [3 TILES](https://studyplayings.web.app/3-tiles.html)
- [JELI2D](https://learnquesters.pages.dev/jeli2d.html)
- [CATEGORY ADVENTURE 4](https://thelearnquesters.pages.dev/category-adventure-4.html)
- [PUSH TO GO](https://studyplayings.web.app/push-to-go.html)
- [CATEGORY GUN238](https://learnquester.github.io/category-gun238.html)
- [CATEGORY FREE RAGDOLL GAMES](https://learnquester.github.io/category-free-ragdoll-games.html)
- [COLLECT BRAINROT ARENA](https://studyplayings.web.app/collect-brainrot-arena.html)
- [MY HOSPITAL LEARN CARE](https://learnquester.pages.dev/my-hospital-learn-care.html)
- [FIND STEAL BRAINROT 67 GAME](https://studyplayings.web.app/find-steal-brainrot-67-game.html)
- [ELEVATOR FIGHT](https://studyplayings.pages.dev/elevator-fight.html)
- [TILE CONNECT CLUB](https://studyplaying.github.io/tile-connect-club.html)
- [TINY CARS](https://studyplaying.github.io/tiny-cars.html)
- [INDEX5](https://thelearnquesters.pages.dev/index5.html)
- [TILE HEXA SORT](https://studyplaying.github.io/tile-hexa-sort.html)
- [CRASH THE ROBOT](https://learnquesters.pages.dev/crash-the-robot.html)
- [GOD OF LIGHT](https://learnquester.pages.dev/god-of-light.html)
- [KUZBASS HORROR](https://studyplaying.github.io/kuzbass-horror.html)
- [STICKMAN THE FLASH](https://studyplaying.github.io/stickman-the-flash.html)
- [TROLL THE TEACHER](https://learnquesters.pages.dev/troll-the-teacher.html)
- [GEOMETRY VIBES MONSTER](https://learnquester.pages.dev/geometry-vibes-monster.html)
- [CLASH RUN](https://learnquesters.pages.dev/clash-run.html)
- [ASMR BEAUTY CLINIC](https://learnquester.pages.dev/asmr-beauty-clinic.html)
- [UNSCREW WOOD PUZZLE](https://studyplaying.github.io/unscrew-wood-puzzle.html)
- [BOLTS AND NUTS PUZZLE](https://learnquesters.pages.dev/bolts-and-nuts-puzzle.html)
- [SNOW RIDER 3D NOSTALGIA](https://studyplaying.github.io/snow-rider-3d-nostalgia.html)
- [FOREST GLADE MYSTERIES](https://studyplaying.github.io/forest-glade-mysteries.html)
- [BOO TIFUL PRINCESS MATCH](https://learnquesters.pages.dev/boo-tiful-princess-match.html)
- [3D BALL BALANCER](https://studyplaying.github.io/3d-ball-balancer.html)
- [ANIMAL BLOCKS](https://studyplayings.web.app/animal-blocks.html)
- [FRUIT MERGE ARENA](https://learnquester.github.io/fruit-merge-arena.html)
- [OFFICE GOLF](https://studyplayings.web.app/office-golf.html)
- [AUTUMN GLAM GALA](https://studyplaying.github.io/autumn-glam-gala.html)
- [DRAW TO HOME 3D](https://learnquesters.pages.dev/draw-to-home-3d.html)
- [SLIDE THEM AWAY](https://studyplaying.github.io/slide-them-away.html)
- [COLOR DOTS CHALLENGE](https://studyplayings.pages.dev/color-dots-challenge.html)
- [PIN PUZZLE SAVE THE SHEEP](https://studyplayings.pages.dev/pin-puzzle-save-the-sheep.html)
- [OBBY VS ZOMBIES](https://studyplayings.web.app/obby-vs-zombies.html)
- [DAN THE MAN](https://studyplaying.github.io/dan-the-man.html)
- [SUPER TANK WRESTLE](https://studyplaying.github.io/super-tank-wrestle.html)
- [GEOMETRIX](https://studyplaying.github.io/geometrix.html)
- [IDLE RESTAURANT TYCOON](https://learnquesters.pages.dev/idle-restaurant-tycoon.html)
- [SQUID CHALLENGE PLAY TO SURVIVE](https://learnquesters.pages.dev/squid-challenge-play-to-survive.html)
- [CATEGORY MATCH 3](https://learnquesters.pages.dev/category-match-3.html)
- [BASKET SPORT STARS](https://studyplayings.web.app/basket-sport-stars.html)
- [SAVE HER TOUR](https://learnquester.pages.dev/save-her-tour.html)
- [PUSH THEM](https://studyplayings.web.app/push-them.html)
- [SNOW ROAD PUZZLE](https://learnquesters.pages.dev/snow-road-puzzle.html)
- [CATEGORY MONSTER206](https://learnquester.github.io/category-monster206.html)
- [MINEBUILD](https://learnquester.pages.dev/minebuild.html)
- [MERMAIDCORE AESTHETICS](https://learnquester.pages.dev/mermaidcore-aesthetics.html)
- [IDLE TRADE ISLE](https://learnquesters.pages.dev/idle-trade-isle.html)
- [SINGLE STROKE LINE DRAW](https://learnquesters.pages.dev/single-stroke-line-draw.html)
- [NINJA CLIMB](https://learnquesters.pages.dev/ninja-climb.html)
- [OVERPROTECTIVE BOYFRIEND](https://learnquester.pages.dev/overprotective-boyfriend.html)
- [CATEGORY ESCAPE 2](https://learnquesters.pages.dev/category-escape-2.html)
- [CONNECT THE DOTS COLOR LINES](https://learnquester.github.io/connect-the-dots-color-lines.html)
- [BR BR PATAPIM OBBY CHALLENGE](https://learnquesters.pages.dev/br-br-patapim-obby-challenge.html)
- [CATCH THE PIG](https://thequizzone.pages.dev/catch-the-pig.html)
- [GAS STATION JUNKYARD TYCOON](https://studyplaying.github.io/gas-station-junkyard-tycoon.html)
- [BLOON POP](https://learnquester.github.io/bloon-pop.html)
- [3D SUPER ROLLING BALL RACE](https://thelearnquester.web.app/3d-super-rolling-ball-race.html)
- [CATEGORY UNBLOCKEDGAMES](https://theskillquest.pages.dev/category-unblockedgames.html)
- [PIXEL FUN COLOR BY NUMBER](https://themindzone.pages.dev/pixel-fun-color-by-number.html)
- [TRIPEAKS SOLITAIRE ESCAPES](https://learnquester.github.io/tripeaks-solitaire-escapes.html)
- [CATEGORY SCRATCH17](https://learnquester.pages.dev/category-scratch17.html)
- [CATEGORY DIFFICULT81](https://themindplay.github.io/category-difficult81.html)
- [SQUID GAME HUNTER](https://studyplaying.github.io/squid-game-hunter.html)
- [CATEGORY ADVENTURE](https://themindplaying.web.app/category-adventure.html)
- [SNOWBOARD GAME PARTY](https://learnquester.github.io/snowboard-game-party.html)
- [PALM ISLAND SOLITAIRE](https://learnquester.github.io/palm-island-solitaire.html)
- [NOOB FUN FISHING](https://learnquester.github.io/noob-fun-fishing.html)
- [OCEAN SMALL HOSPITAL DOCTOR](https://themindzone.pages.dev/ocean-small-hospital-doctor.html)
- [SNAKE PUZZLE 3D](https://thelearnquester.web.app/snake-puzzle-3d.html)
- [MAFIA ROULETTE](https://themindplay.github.io/mafia-roulette.html)
- [SAVE THE PIGGIES](https://themindplay.github.io/save-the-piggies.html)
- [MAZE HIDE OR SEEK](https://studyplaying.github.io/maze-hide-or-seek.html)
- [GUN WAR Z1](https://studyplayings.pages.dev/gun-war-z1.html)
- [ULTIMATE ROBO DUEL 3D](https://learnquester.github.io/ultimate-robo-duel-3d.html)
- [CATEGORY FPS](https://themindplay.pages.dev/category-fps.html)
- [TAPE SORT 3D](https://thelearnquesters.pages.dev/tape-sort-3d.html)
- [PUSHOVER 3D](https://themindzone.pages.dev/pushover-3d.html)
- [MY FIRE STATION WORLD](https://themindzone.pages.dev/my-fire-station-world.html)
- [MY PERFECT FARM](https://thelearnquesters.pages.dev/my-perfect-farm.html)
- [CATEGORY SNAKE GAMES](https://theskillquest.pages.dev/category-snake-games.html)
- [STEAL ITEMS IO](https://studyplaying.github.io/steal-items-io.html)
- [CATEGORY RACING DRIVING 2](https://studyplayings.pages.dev/category-racing-driving-2.html)
- [CATEGORY BRAIN](https://theskillquest.pages.dev/category-brain.html)
- [IDLE BATHROOM EMPIRE TYCOON](https://themindplay.github.io/idle-bathroom-empire-tycoon.html)
- [CATEGORY 3D1 371](https://themindplay.github.io/category-3d1-371.html)
- [OFFROAD CLIMB 4X4](https://learnquester.github.io/offroad-climb-4x4.html)
- [HAWAII MATCH 6](https://themindplay.github.io/hawaii-match-6.html)
- [GRANDMA RECIPE RAMEN](https://themindzone.pages.dev/grandma-recipe-ramen.html)
- [BUILD YOUR AQUARIUM](https://learnquesters.pages.dev/build-your-aquarium.html)
- [CATEGORY PREMIUM PERKS71](https://quizverses.github.io/category-premium-perks71.html)
- [ANIME DRESS UP DOLL DRESS UP](https://learnquester.pages.dev/anime-dress-up-doll-dress-up.html)
- [SPLIT SHOT BALL ADVENTURE](https://iskillquest.pages.dev/split-shot-ball-adventure.html)
- [CATEGORY SPACE57](https://studyquests.github.io/category-space57.html)
- [FRAY FIGHT](https://studyquests.github.io/fray-fight.html)
- [ARTILLERY VS TANKS](https://quizverses.github.io/artillery-vs-tanks.html)
- [QUBE 2048](https://themindplay.pages.dev/qube-2048.html)
- [CATEGORY SPOT THE DIFFERENCE](https://studyplayings.pages.dev/category-spot-the-difference.html)
- [ICE CUBE](https://themindplay.pages.dev/ice-cube.html)
- [CATEGORY CAR](https://themindplay.pages.dev/category-car.html)
- [SIBERIAN ASSAULT](https://quizverses.github.io/siberian-assault.html)
- [SCARY PAIRS](https://themindplay.github.io/scary-pairs.html)
- [CATEGORY PUZZLE 4](https://thelearnquesters.pages.dev/category-puzzle-4.html)
- [OBBY POGO PARKOUR](https://studyquesthub.web.app/obby-pogo-parkour.html)
- [ESCAPE OR DIE TROLL DEVIL LEVELS](https://iskillquest.pages.dev/escape-or-die-troll-devil-levels.html)
- [ITALIAN BRAINROT IN GEOMETRY DASH](https://thelearnquesters.pages.dev/italian-brainrot-in-geometry-dash.html)
- [UPSIDE DOWN](https://thelearnquesters.pages.dev/upside-down.html)
- [DEADFLIP FRENZY](https://studyplaying.github.io/deadflip-frenzy.html)
- [CATEGORY INTERSTELLAR](https://learnquester.github.io/category-interstellar.html)
- [CATEGORY PREMIUM PERKS74](https://learnquester.pages.dev/category-premium-perks74.html)
- [MOW IT](https://learnquester.pages.dev/mow-it.html)
- [SAVE THE BEAUTY](https://themindplay.github.io/save-the-beauty.html)
- [CATEGORY ZOMBIE175](https://theskillquest.pages.dev/category-zombie175.html)
- [FOREST GLADE MYSTERIES](https://themindplay.github.io/forest-glade-mysteries.html)
- [UNDERWATER SURVIVAL](https://studyplaying.github.io/underwater-survival.html)
- [RACE TIME](https://thelearnquesters.pages.dev/race-time.html)
- [INDEX7](https://themindplay.github.io/index7.html)
