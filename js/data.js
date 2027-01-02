/* Plummy Ads gallery: every format. */
window.PLUMMY = {
 "categories": [
  {
   "id": "player",
   "title": "In the player"
  },
  {
   "id": "grid",
   "title": "Grids and thumbnails"
  },
  {
   "id": "offers",
   "title": "Live and offers"
  },
  {
   "id": "display",
   "title": "Display and high impact"
  },
  {
   "id": "interactive",
   "title": "Ask and interactive"
  },
  {
   "id": "shop",
   "title": "Shop and premium"
  }
 ],
 "statuses": [
  {
   "id": "built",
   "title": "Built for adult",
   "hint": "Built and tested in our lab, off until the site turns it on"
  },
  {
   "id": "designed",
   "title": "Designed",
   "hint": "Design written, not built yet"
  },
  {
   "id": "adapt",
   "title": "Adapted",
   "hint": "An existing format, set up for adult sites with partner offers or an adult network's tag"
  },
  {
   "id": "idea",
   "title": "New idea",
   "hint": "Not built yet; the picture is a stand-in from another format"
  }
 ],
 "buyers": {
  "cam": "Cam platforms",
  "vod": "VOD and creators",
  "dating": "Dating",
  "ai": "AI companions",
  "games": "Adult games",
  "aff": "Affiliates",
  "toys": "Toy brands",
  "site": "The site itself"
 },
 "formats": [
  {
   "id": "preroll",
   "name": "Pre-roll in the site's player",
   "market": "instream, VAST",
   "cat": "player",
   "status": "built",
   "pitch": "A video ad before the video, in the player the site already has. No Google player, own skip button.",
   "points": [
    "Works with a plain <video>, video.js, JW Player and Fluid Player without its own ads",
    "Up to 3 VAST tags in order, one shared time limit; progress signals sent",
    "Skip after the time the tag allows, the video starts where it was"
   ],
   "buyers": [
    "vod",
    "cam",
    "dating",
    "aff"
   ],
   "price": "CPM, CPA",
   "scene": "preroll"
  },
  {
   "id": "pause",
   "name": "Pause ad",
   "market": "pause overlay",
   "cat": "player",
   "status": "built",
   "pitch": "When the visitor pauses, an offer card sits over the frozen video. Gone the moment they press play.",
   "points": [
    "Only on a real pause, never on buffering or seeking",
    "An offer card; an image from a tag is not built yet",
    "One layer at a time over the player"
   ],
   "buyers": [
    "cam",
    "vod",
    "dating"
   ],
   "price": "CPC, CPA",
   "scene": "pause"
  },
  {
   "id": "endcard",
   "name": "End card",
   "market": "post-roll / end card",
   "cat": "player",
   "status": "built",
   "pitch": "When the video ends: one matched offer next to \"watch next\", instead of a blank screen.",
   "points": [
    "Not shown over the site's own end screen or autoplay",
    "The offer is matched to the video",
    "Never blocks the next video"
   ],
   "buyers": [
    "vod",
    "cam"
   ],
   "price": "CPC, CPA",
   "scene": "endcard"
  },
  {
   "id": "reel",
   "name": "Reel ad slide",
   "market": "9:16 in-feed video",
   "cat": "player",
   "status": "built",
   "pitch": "A full slide in the site's own feed of vertical clips, after every few clips. Video ad or a portrait card.",
   "points": [
    "Enters a feed the site already has, no feed of our own",
    "VAST video with progress signals, or a 300x250 when there is no video",
    "One at a time: the clip behind it pauses"
   ],
   "buyers": [
    "vod",
    "cam",
    "ai"
   ],
   "price": "CPM, CPA",
   "scene": "reel"
  },
  {
   "id": "slider",
   "name": "In-video slider",
   "market": "in-video banner / slider",
   "cat": "player",
   "status": "built",
   "pitch": "A small card slides into a corner of the playing video after a minute. One tap closes it for the visit.",
   "points": [
    "Never covers the centre of the picture",
    "Once per video, capped per visit",
    "The honest version of the market's in-video slider: no fake chat look"
   ],
   "buyers": [
    "cam",
    "dating",
    "ai"
   ],
   "price": "CPC, CPA",
   "scene": "slider"
  },
  {
   "id": "scenemarker",
   "name": "Scene marker",
   "market": "shoppable video hotspot",
   "cat": "player",
   "status": "built",
   "pitch": "At a moment a brand has booked, a slim tag in the player: \"Seen in this scene\". A tap opens a small card, and the video keeps playing.",
   "points": [
    "Only moments booked by hand, per video: nothing is guessed from the picture",
    "At most two per video, a minute or more apart; closing one ends them for the visit",
    "On phones the tag itself is the link, so no card covers the picture"
   ],
   "buyers": [
    "toys",
    "vod"
   ],
   "price": "Flat fee per video, CPC, CPA",
   "scene": "scenemarker"
  },
  {
   "id": "midroll",
   "name": "Scene-break mid-roll",
   "market": "mid-roll",
   "cat": "player",
   "status": "built",
   "pitch": "Long videos get one short ad at a scene change, never in the middle of a scene.",
   "points": [
    "Only videos over 15 minutes",
    "Scene marks from the site, or the chapter list it already shows",
    "Visible \"Ad in 5 s\" note on the progress bar"
   ],
   "buyers": [
    "vod",
    "cam"
   ],
   "price": "CPM",
   "scene": "midroll"
  },
  {
   "id": "floating",
   "name": "Floating trailer",
   "market": "sticky video player",
   "cat": "player",
   "status": "built",
   "pitch": "A studio trailer in a small corner player that stays with the visitor down a category or blog page. Muted until tapped.",
   "points": [
    "Never on a page with the site's own player",
    "Close button at once; gone when the trailer ends, once per visit",
    "Off on phones unless the site asks: a video that stays on a small screen breaks the Better Ads Standards"
   ],
   "buyers": [
    "vod"
   ],
   "price": "CPM, CPV",
   "scene": "floating",
   "noPhone": "Off on phones, to keep to the Better Ads Standards."
  },
  {
   "id": "outstream",
   "name": "Outstream trailer",
   "market": "in-article video",
   "cat": "player",
   "status": "built",
   "pitch": "A muted trailer that plays when it scrolls into view in a review, blog or forum post.",
   "points": [
    "Content sites: reviews, guides, forums",
    "Plays only while on screen, sound only by a tap",
    "No ad: the place goes to another adult ad or stays closed"
   ],
   "buyers": [
    "vod",
    "cam"
   ],
   "price": "CPM, CPV",
   "scene": "outstream"
  },
  {
   "id": "audioads",
   "name": "Audio story ads",
   "market": "audio pre-roll / mid-roll",
   "cat": "player",
   "status": "built",
   "pitch": "A short audio ad before an audio story, and one at a chapter break in long stories.",
   "points": [
    "Skippable after 5 s",
    "Never louder than the story",
    "\"Ad · Brand\", the time left and a link over the site's player"
   ],
   "buyers": [
    "ai",
    "toys",
    "vod"
   ],
   "price": "CPM, CPL",
   "scene": "audioads"
  },
  {
   "id": "thumbs",
   "name": "Sponsored thumbnails",
   "market": "in-feed native",
   "cat": "grid",
   "status": "built",
   "pitch": "Your tile inside the site's video grid, in the site's own tile look, clearly marked \"Ad\".",
   "points": [
    "Copies the size and title style of the site's tiles",
    "Directly sold or from a network's native feed",
    "Cap per visitor per day"
   ],
   "buyers": [
    "vod",
    "cam",
    "ai",
    "aff"
   ],
   "price": "CPC, CPA",
   "scene": "thumbs"
  },
  {
   "id": "livetile",
   "name": "Live-now tile",
   "market": "cam widget",
   "cat": "grid",
   "status": "built",
   "pitch": "One tile in the grid shows a cam room that is live right now, muted, matched to the page's category.",
   "points": [
    "Live preview muted, a \"Live\" mark and viewer count",
    "Only rooms that are live this minute",
    "Falls back to a still when the stream will not start"
   ],
   "buyers": [
    "cam"
   ],
   "price": "CPA, revenue share",
   "scene": "livetile"
  },
  {
   "id": "trailer",
   "name": "Trailer tile",
   "market": "native video",
   "cat": "grid",
   "status": "built",
   "pitch": "A grid tile that plays a short muted preview of the studio's trailer while it is on screen or under the mouse.",
   "points": [
    "Same size as the site's tiles",
    "Muted preview, loops; under the mouse or on screen",
    "Tap opens the studio's page, labelled \"Ad\""
   ],
   "buyers": [
    "vod"
   ],
   "price": "CPC",
   "scene": "trailer"
  },
  {
   "id": "reco",
   "name": "\"More like this\" widget",
   "market": "recommendation widget",
   "cat": "grid",
   "status": "built",
   "pitch": "A row under the player: the site's own related videos with one or two sponsored tiles mixed in.",
   "points": [
    "Site's videos first, ads marked",
    "Swipes sideways, the site's own tile look",
    "Offers matched to the video's tags"
   ],
   "buyers": [
    "vod",
    "cam",
    "ai"
   ],
   "price": "CPC",
   "scene": "reco"
  },
  {
   "id": "studioshelf",
   "name": "Studio shelf",
   "market": "sponsored content row",
   "cat": "grid",
   "status": "built",
   "pitch": "A row of the site's own videos from one studio, \"Presented by\" that studio, on the home page or under the player.",
   "points": [
    "4 to 6 videos that open on the site; only the last tile leaves it",
    "Only videos the studio has listed; one the site has under another studio is left out",
    "The visitor watches more of the site, and the site is paid for the row"
   ],
   "buyers": [
    "vod"
   ],
   "price": "Flat fee per week or CPM",
   "scene": "studioshelf"
  },
  {
   "id": "interscroller",
   "name": "Interscroller",
   "market": "parallax",
   "cat": "grid",
   "status": "adapt",
   "pitch": "On phones, a full-screen creative revealed between two rows of the grid as the visitor scrolls past.",
   "points": [
    "Phones only",
    "Image or muted video",
    "Scrolls away on its own, no close needed"
   ],
   "buyers": [
    "cam",
    "dating",
    "ai"
   ],
   "price": "CPM",
   "scene": "interscroller"
  },
  {
   "id": "search",
   "name": "Sponsored search results",
   "market": "search ads",
   "cat": "grid",
   "status": "built",
   "pitch": "One or two marked results on top of the site's own search results, matched to the search words.",
   "points": [
    "Search pages are not monetised on most sites today",
    "Uses the search words, never stores them",
    "Marked \"Sponsored\", same look as the results"
   ],
   "buyers": [
    "vod",
    "cam",
    "ai"
   ],
   "price": "CPC",
   "scene": "search"
  },
  {
   "id": "category",
   "name": "Category sponsorship",
   "market": "section sponsorship",
   "cat": "grid",
   "status": "built",
   "pitch": "\"Cosplay, presented by ...\": a band at the top of a category page and a sponsored first tile.",
   "points": [
    "Sold per category per week",
    "Plummy Ripeness categories map one to one",
    "Band shrinks to a line on phones"
   ],
   "buyers": [
    "vod",
    "cam"
   ],
   "price": "Flat fee, CPM",
   "scene": "category"
  },
  {
   "id": "removed",
   "name": "Removed-video help",
   "market": "404 page unit",
   "cat": "grid",
   "status": "built",
   "pitch": "On \"This video was removed\" or an empty search: the site's own videos to watch next, and one offer under them.",
   "points": [
    "The site's videos come first, the ad after them",
    "Made to avoid other videos of a person named in the removed address",
    "Nothing on a search page that has results"
   ],
   "buyers": [
    "vod",
    "cam",
    "dating",
    "ai"
   ],
   "price": "CPC, CPA",
   "scene": "removed"
  },
  {
   "id": "sponsoredtag",
   "name": "Sponsored tag",
   "market": "sponsored keyword",
   "cat": "grid",
   "status": "built",
   "pitch": "One tag in the video's tag row, marked as an ad, leads to the studio's page for that category.",
   "points": [
    "Only a tag the video already has, or its group",
    "One per page, after the site's own tags, in their look, starting with \"Ad\"",
    "Never cut and never pushes the page down: no room, no tag"
   ],
   "buyers": [
    "vod",
    "cam"
   ],
   "price": "Flat fee per category, CPC",
   "scene": "sponsoredtag"
  },
  {
   "id": "threadad",
   "name": "Thread ad",
   "market": "native in comments / forums",
   "cat": "grid",
   "status": "built",
   "pitch": "A labelled post between forum replies or video comments, in the site's own post look.",
   "points": [
    "The brand as author, \"Ad\" in place of the date",
    "Never in the first two replies, one per page",
    "No fake member, no buttons that do nothing"
   ],
   "buyers": [
    "cam",
    "dating",
    "vod",
    "ai",
    "toys"
   ],
   "price": "CPM, CPC",
   "scene": "threadad"
  },
  {
   "id": "photoviewer",
   "name": "Photo viewer ad",
   "market": "photo gallery ad",
   "cat": "grid",
   "status": "built",
   "pitch": "An ad between pictures in the site's photo viewer, for photo and gallery sites.",
   "points": [
    "Under the photo, or over the bottom of a full-screen one",
    "Partner offers or an adult network's tag",
    "Capped per set"
   ],
   "buyers": [
    "cam",
    "dating",
    "vod"
   ],
   "price": "CPM",
   "scene": "photoviewer"
  },
  {
   "id": "endpage",
   "name": "End-of-page card",
   "market": "pagination ad",
   "cat": "grid",
   "status": "built",
   "pitch": "Under the page numbers of a video grid: one ad and a large \"Next page\" button.",
   "points": [
    "Shown when a visitor has finished the page and is choosing where to go next",
    "The button opens the site's own next page, and the page numbers never move",
    "The ad and the button are kept apart, and the first second takes no press, against wrong taps",
    "When no ad comes, nothing is added to the page"
   ],
   "buyers": [
    "cam",
    "dating",
    "ai",
    "vod"
   ],
   "price": "CPM or CPC, as the ad that fills it",
   "scene": "endpage"
  },
  {
   "id": "pick",
   "name": "Pick",
   "market": "context-matched offer slot",
   "cat": "offers",
   "status": "built",
   "pitch": "One slot that picks the best offer for each view: cam, dating, AI companion or VOD, matched to the scene.",
   "points": [
    "Choice by expected value per category and country",
    "Under the player, in the sidebar or in the grid",
    "Control group to prove the gain"
   ],
   "buyers": [
    "cam",
    "vod",
    "dating",
    "ai"
   ],
   "price": "CPA, revenue share",
   "scene": "pick"
  },
  {
   "id": "livestrip",
   "name": "Live strip",
   "market": "cam widget row",
   "cat": "offers",
   "status": "built",
   "pitch": "A row of live rooms under the player, matched to the video's tags. \"Live now, like this video\".",
   "points": [
    "3-6 live tiles, scrolls sideways on phones",
    "Only rooms live this minute",
    "One cam partner or several"
   ],
   "buyers": [
    "cam"
   ],
   "price": "CPA, revenue share",
   "scene": "livestrip"
  },
  {
   "id": "performer",
   "name": "Performer card",
   "market": "creator promotion",
   "cat": "offers",
   "status": "built",
   "pitch": "The performer in this video, live now or on their fan page, in a card beside the performer tags.",
   "points": [
    "Only when the site lists the performer and the partner confirms the match",
    "Live mark when they are on cam",
    "Fan page with the partner's free trial"
   ],
   "buyers": [
    "cam",
    "vod"
   ],
   "price": "CPA",
   "scene": "performer"
  },
  {
   "id": "creator",
   "name": "Creator spotlight",
   "market": "creator promotion / booked day",
   "cat": "offers",
   "status": "built",
   "pitch": "One creator books the day: a card in the video grid or on the home page with a picture, the name, one line and \"See their page\".",
   "points": [
    "Only creators whose age and consent the partner platform has verified",
    "\"Creator of the day\" only for a one-day booking; never \"top\" or \"most popular\"",
    "A character made with AI says so in the ad label"
   ],
   "buyers": [
    "vod",
    "cam",
    "ai"
   ],
   "price": "Flat fee per day",
   "scene": "creator"
  },
  {
   "id": "fullversion",
   "name": "Full version card",
   "market": "film promotion",
   "cat": "offers",
   "status": "built",
   "pitch": "Under a clip: the studio's full film this clip comes from, with both lengths, the price and a link.",
   "points": [
    "Only for videos the studio listed itself, never a guess",
    "Lengths and price only when the studio gives them",
    "The video's id never leaves the page"
   ],
   "buyers": [
    "vod"
   ],
   "price": "CPC, CPA (sale)",
   "scene": "fullversion"
  },
  {
   "id": "fullset",
   "name": "Full set card",
   "market": "photo set promotion",
   "cat": "offers",
   "status": "built",
   "pitch": "Under a photo gallery: the studio's full set these photos come from, with both numbers, the price and a link.",
   "points": [
    "Only for galleries the studio listed itself, never a guess",
    "Shown only when the studio states that everybody in the set is an adult",
    "The price always with the day it was read; the gallery's number never leaves the page"
   ],
   "buyers": [
    "vod"
   ],
   "price": "CPC, CPA (sale)",
   "scene": "fullset"
  },
  {
   "id": "filmbundle",
   "name": "Film bundle card",
   "market": "film bundle promotion",
   "cat": "offers",
   "status": "built",
   "pitch": "Several films from one studio at one price: up to four covers, the titles, the price and a link to the bundle.",
   "points": [
    "Only bundles whose studio states one payment, no subscription, and an all-adult cast",
    "The price always with the day it was read; no crossed-out price, no \"you save\", no countdown",
    "Fits the page's category; as a block, or as one tile of the video grid"
   ],
   "buyers": [
    "vod"
   ],
   "price": "CPC, CPA (sale)",
   "scene": "filmbundle"
  },
  {
   "id": "lookaround",
   "name": "Look-around preview",
   "market": "VR film promotion",
   "cat": "offers",
   "status": "built",
   "pitch": "For VR films: a still picture the visitor drags to the side to look around the scene, with the headsets, the length, the price and a link to the film.",
   "points": [
    "One wide picture, never a video; it loads only when the visitor starts to look around",
    "Dragging goes sideways only, so the page still scrolls; arrows and keys work too; the phone's motion sensors are never asked for",
    "Only films whose studio states an all-adult cast; the price always with the day it was read"
   ],
   "buyers": [
    "vod"
   ],
   "price": "CPC, CPA (sale)",
   "scene": "lookaround"
  },
  {
   "id": "episode",
   "name": "Episode card",
   "market": "vertical series promotion",
   "cat": "offers",
   "status": "built",
   "pitch": "A tap plays one short, tall episode of a series right in the card. At the end: \"Watch again\" or the next episode at the brand.",
   "points": [
    "Nothing of the film loads before the tap, and the card never changes size",
    "Stops when the visitor scrolls past it, leaves the tab or starts a video; one episode, never the next by itself",
    "Only series whose maker states that the whole cast is adult; a series made with AI says so on the card"
   ],
   "buyers": [
    "vod",
    "ai"
   ],
   "price": "CPV, CPC",
   "scene": "episode"
  },
  {
   "id": "premiere",
   "name": "Premiere card",
   "market": "film release promotion",
   "cat": "offers",
   "status": "built",
   "pitch": "A new film with its release day, \"Add to calendar\" and the trailer. From that day on, for two weeks: \"Out now\" and \"See the film\".",
   "points": [
    "The date is the studio's own; no countdown and never \"Out now\" a day early",
    "The calendar entry's title names neither the film nor the studio, as calendars are shared",
    "Fits the page's category, or takes one tile of the video grid; works best with a brand day"
   ],
   "buyers": [
    "vod"
   ],
   "price": "Flat fee per release, CPC",
   "scene": "premiere"
  },
  {
   "id": "freefilm",
   "name": "Free film card",
   "market": "free film promotion",
   "cat": "offers",
   "status": "built",
   "pitch": "One full film a studio gives away until a day: \"Free to watch until 31 January\", its length, \"No payment card needed\".",
   "points": [
    "Shown only when the studio states that the film is free, that no payment card is needed, and its last free day",
    "Says so when the studio asks for an e-mail address",
    "Gone once the last day is over, even on an open page; no countdown"
   ],
   "buyers": [
    "vod"
   ],
   "price": "Flat fee per film, CPC",
   "scene": "freefilm"
  },
  {
   "id": "nearby",
   "name": "Honest nearby card",
   "market": "dating offer",
   "cat": "offers",
   "status": "built",
   "pitch": "A dating offer that names the visitor's country or city, with no fake profiles and no fake messages.",
   "points": [
    "Place from the request only, never stored",
    "Real offer text from the advertiser, reviewed",
    "The fix for the market's fake \"women near you\" banners"
   ],
   "buyers": [
    "dating"
   ],
   "price": "CPA (sign-up)",
   "scene": "nearby"
  },
  {
   "id": "quality",
   "name": "Quality unlock",
   "market": "rewarded video (HD unlock)",
   "cat": "player",
   "status": "built",
   "pitch": "A visitor who picks HD on a free video watches one short ad to the end and gets HD for 30 minutes, or takes a partner's premium trial.",
   "points": [
    "Replaces the site's paywall only at the moment the visitor asks for HD",
    "The ad plays in the site's own player, no Google code",
    "Skip or close = no unlock, the video goes on"
   ],
   "buyers": [
    "vod",
    "cam"
   ],
   "price": "CPM (completed view), CPA (trial)",
   "scene": "quality"
  },
  {
   "id": "notice",
   "name": "Labelled notice",
   "market": "in-page push",
   "cat": "offers",
   "status": "built",
   "pitch": "The in-page push look the market pays for, always marked \"Ad\" and never pretending to be a message.",
   "points": [
    "One per visit, after 30 s on the page",
    "Ad label and advertiser name always shown",
    "No unread counts, no sender avatars"
   ],
   "buyers": [
    "dating",
    "ai",
    "cam"
   ],
   "price": "CPC",
   "scene": "notice"
  },
  {
   "id": "exit",
   "name": "Exit card",
   "market": "exit-intent unit",
   "cat": "offers",
   "status": "built",
   "pitch": "\"Before you go\": three of the site's videos and one offer, when the visitor moves to leave.",
   "points": [
    "Desktop: mouse to the tab bar; phones: fast scroll up",
    "Once per visit",
    "The site's videos first"
   ],
   "buyers": [
    "vod",
    "cam",
    "dating"
   ],
   "price": "CPC",
   "scene": "exit"
  },
  {
   "id": "dealcard",
   "name": "Partner deal card",
   "market": "coupon / deal",
   "cat": "offers",
   "status": "built",
   "pitch": "A brand's real deal: the code, a Copy button and the partner's own end date.",
   "points": [
    "No countdown clocks, an ended deal is never shown",
    "Copying the code is counted: real intent for the buyer",
    "Discreet mode works as on the offer card"
   ],
   "buyers": [
    "toys",
    "vod",
    "dating",
    "ai"
   ],
   "price": "CPA",
   "scene": "dealcard"
  },
  {
   "id": "trialcard",
   "name": "Honest trial card",
   "market": "trial offer",
   "cat": "offers",
   "status": "built",
   "pitch": "A service's trial with nothing hidden: what it costs, what comes after it in the same size, how to cancel, and a reminder before it renews.",
   "points": [
    "A trial that leaves out the price after it, the payment card or how to cancel is never shown",
    "The reminder is a calendar file made in the page, and its title names no service",
    "No countdown, no \"free\" when it costs money; the price always with the day it was read"
   ],
   "buyers": [
    "vod",
    "dating",
    "ai"
   ],
   "price": "CPA (trial start)",
   "scene": "trialcard"
  },
  {
   "id": "download",
   "name": "Download page card",
   "market": "post-download offer",
   "cat": "offers",
   "status": "built",
   "pitch": "After the visitor presses the site's own Download, one marked offer appears under \"Your download is starting\".",
   "points": [
    "The download is never delayed or hidden",
    "Offers that read like a download, play or continue button are left out",
    "It cannot be pressed in its first second, and never pushes a download button away"
   ],
   "buyers": [
    "vod",
    "toys",
    "ai",
    "dating"
   ],
   "price": "CPC / CPA",
   "scene": "download"
  },
  {
   "id": "onphone",
   "name": "Open on your phone",
   "market": "QR code / cross-device",
   "cat": "offers",
   "status": "built",
   "pitch": "On a computer, a small link on the offer card, deal card or show reminder shows a QR code, so the visitor can open the offer on their own phone.",
   "points": [
    "The code shows only when the visitor asks for it, and a second press hides it",
    "Made in the page: it holds the offer's link and nothing about the visitor",
    "Not shown on phones and tablets, or while discreet mode covers the card"
   ],
   "buyers": [
    "ai",
    "dating",
    "cam",
    "vod",
    "toys"
   ],
   "price": "As the card it is on",
   "scene": "onphone"
  },
  {
   "id": "showreminder",
   "name": "Show reminder",
   "market": "cam schedule",
   "cat": "offers",
   "status": "built",
   "pitch": "The performer's next scheduled live show in the visitor's own time, with \"Add to calendar\".",
   "points": [
    "Only real scheduled shows in the next 7 days",
    "A calendar file, never a browser notification prompt",
    "Matched by the performer's exact name; the names never leave the page"
   ],
   "buyers": [
    "cam"
   ],
   "price": "CPC, CPA",
   "scene": "showreminder"
  },
  {
   "id": "tonight",
   "name": "Tonight's live",
   "market": "cam schedule list",
   "cat": "offers",
   "status": "built",
   "pitch": "Three to five live shows scheduled for this evening that fit the page, each in the visitor's own time and with \"Add to calendar\".",
   "points": [
    "Chosen by the page's category, never by who is visiting",
    "Never says that anybody is live now; a show that has started leaves the list",
    "A performer counts as seen only when their own line was on screen"
   ],
   "buyers": [
    "cam"
   ],
   "price": "CPC, CPA",
   "scene": "tonight"
  },
  {
   "id": "display",
   "name": "Display banners",
   "market": "IAB sizes",
   "cat": "display",
   "status": "adapt",
   "pitch": "The 300x250, 728x90, 300x100 and 160x600 places adult networks sell, filled from their zones.",
   "points": [
    "Demand from adult network zones and direct deals",
    "Capped, and loaded only when near the screen",
    "Discreet mode available"
   ],
   "buyers": [
    "cam",
    "dating",
    "vod",
    "aff"
   ],
   "price": "CPM, CPC",
   "scene": "display"
  },
  {
   "id": "footer",
   "name": "Under-player row",
   "market": "300x250 footer row",
   "cat": "display",
   "status": "adapt",
   "pitch": "Two or three 300x250 side by side under the player, the classic tube-site place, sold as one unit.",
   "points": [
    "One request, one template per child",
    "Phones: one at a time",
    "Can mix a Pick and two banners"
   ],
   "buyers": [
    "cam",
    "dating",
    "vod"
   ],
   "price": "CPM, CPA",
   "scene": "footer"
  },
  {
   "id": "sticky",
   "name": "In-Screen",
   "market": "sticky footer",
   "cat": "display",
   "status": "adapt",
   "pitch": "A banner fixed to the bottom of the phone screen, with a close button.",
   "points": [
    "Phones and tablets",
    "Hides while the video plays full screen",
    "Refresh only when seen"
   ],
   "buyers": [
    "dating",
    "cam",
    "ai"
   ],
   "price": "CPM",
   "scene": "sticky"
  },
  {
   "id": "topsticky",
   "name": "Top In-Screen",
   "market": "top adhesion",
   "cat": "display",
   "status": "adapt",
   "pitch": "A slim banner under the site's header that stays while the visitor scrolls the grid.",
   "points": [
    "320x50 on phones, 728x90 on desktop",
    "Gives way on the watch page",
    "Close at once"
   ],
   "buyers": [
    "cam",
    "dating"
   ],
   "price": "CPM",
   "scene": "topsticky"
  },
  {
   "id": "rail",
   "name": "Vertical In-Screen",
   "market": "side rail",
   "cat": "display",
   "status": "adapt",
   "pitch": "A tall banner in the empty side space of wide screens, following the scroll.",
   "points": [
    "Only when the screen has room",
    "160x600 or 300x600",
    "Desktop only"
   ],
   "buyers": [
    "cam",
    "vod"
   ],
   "price": "CPM",
   "scene": "rail"
  },
  {
   "id": "corner",
   "name": "Corner",
   "market": "corner ad",
   "cat": "display",
   "status": "adapt",
   "pitch": "A small card in the bottom corner of grid and gallery pages, one tap to close.",
   "points": [
    "Never on top of the player",
    "Once per visit",
    "Image or short muted clip"
   ],
   "buyers": [
    "cam",
    "dating",
    "ai"
   ],
   "price": "CPC",
   "scene": "corner"
  },
  {
   "id": "interstitial",
   "name": "Capped interstitial",
   "market": "IAB interstitial",
   "cat": "display",
   "status": "adapt",
   "pitch": "A full-screen ad between two pages, at most once every few pages, close button from the first second.",
   "points": [
    "Cap per visit and per day",
    "Never on the first page of a visit",
    "Plummy \"capped interstitials\""
   ],
   "buyers": [
    "cam",
    "dating",
    "vod"
   ],
   "price": "CPM",
   "scene": "interstitial"
  },
  {
   "id": "underimage",
   "name": "Under Image",
   "market": "gallery banner",
   "cat": "display",
   "status": "adapt",
   "pitch": "A banner right under the photo in picture sets, where the eyes already are.",
   "points": [
    "Photo and gallery sites",
    "Changes with every few photos, only when seen",
    "Same width as the photo"
   ],
   "buyers": [
    "cam",
    "dating"
   ],
   "price": "CPM",
   "scene": "underimage"
  },
  {
   "id": "inimage",
   "name": "In image",
   "market": "in-image overlay",
   "cat": "display",
   "status": "adapt",
   "pitch": "A slim band over the lower part of a large photo, closable, matched to the set's category.",
   "points": [
    "Covers at most the bottom 20 %",
    "Large photos only",
    "Close at once"
   ],
   "buyers": [
    "cam",
    "dating",
    "toys"
   ],
   "price": "CPC",
   "scene": "inimage"
  },
  {
   "id": "gallerybreak",
   "name": "Gallery ad",
   "market": "slideshow ad",
   "cat": "display",
   "status": "adapt",
   "pitch": "Every few photos in a slideshow, one slide is an ad. Swipe past it like any photo.",
   "points": [
    "Every 6-10 photos",
    "Counts as a page view for the set",
    "Never the first slide"
   ],
   "buyers": [
    "cam",
    "dating",
    "vod"
   ],
   "price": "CPM",
   "scene": "gallerybreak"
  },
  {
   "id": "skin",
   "name": "Site skin",
   "market": "wallpaper / takeover",
   "cat": "display",
   "status": "adapt",
   "pitch": "A cam or studio brand around the whole grid on wide screens, for a launch day or a big show.",
   "points": [
    "Sold per day, direct only",
    "Desktop only",
    "Clickable sides, the grid stays untouched"
   ],
   "buyers": [
    "cam",
    "vod"
   ],
   "price": "Flat fee",
   "scene": "skin"
  },
  {
   "id": "brandday",
   "name": "Brand day",
   "market": "page takeover / roadblock",
   "cat": "display",
   "status": "built",
   "pitch": "For the days it booked, one brand has every ad place of ours on the page: the band, a thumbnail and the card by the player.",
   "points": [
    "All or nothing: if a picture or a place is missing, the usual ads run",
    "It never adds an ad; every other ad of ours steps aside",
    "Each place says \"Presented by\" the brand; the site's own page and player are not touched"
   ],
   "buyers": [
    "vod",
    "cam",
    "toys"
   ],
   "price": "Flat fee per day",
   "scene": "brandday"
  },
  {
   "id": "house",
   "name": "Site's own message",
   "market": "house ad",
   "cat": "display",
   "status": "built",
   "pitch": "When no offer comes for a place, the site fills it with a line of its own: \"Go premium\", \"Our newsletter\".",
   "points": [
    "Always tried last, so it never takes the place of a paid ad",
    "No ad label for the site's own service; the label comes back when it links elsewhere, such as an app store",
    "Up to 5 messages, one at a time on a page, and never counted as an ad view"
   ],
   "buyers": [
    "site"
   ],
   "price": "No ad income: it fills places that would stay empty",
   "scene": "house"
  },
  {
   "id": "zonefill",
   "name": "Empty-zone fill",
   "market": "backfill, passback",
   "cat": "display",
   "status": "built",
   "pitch": "Another network leaves an ad space on the page empty. Our ad takes the space, and leaves if the network fills it after all.",
   "points": [
    "Only in the spaces the site names, two per page unless the site says otherwise",
    "Nothing on the page moves, and the site's own ad space is not altered",
    "First it only counts how often each space stays empty; filling is switched on after that"
   ],
   "buyers": [
    "cam",
    "dating",
    "ai",
    "vod"
   ],
   "price": "CPM or CPC, as the ad that fills it",
   "scene": "zonefill"
  },
  {
   "id": "ask",
   "name": "Ask box",
   "market": "AI answer box",
   "cat": "interactive",
   "status": "adapt",
   "pitch": "Visitors ask the site a question (\"videos like this?\", \"which category?\") and the answer comes with a matched offer.",
   "points": [
    "Answers only from the site's own catalogue",
    "One sponsored answer, marked",
    "Plummy's \"Ask box\""
   ],
   "buyers": [
    "ai",
    "cam",
    "vod"
   ],
   "price": "CPC, CPA",
   "scene": "ask"
  },
  {
   "id": "aicompanion",
   "name": "AI companion preview",
   "market": "sponsored chat",
   "cat": "interactive",
   "status": "built",
   "pitch": "An AI companion brand lets the visitor try three messages with its character, in a box marked \"Ad\".",
   "points": [
    "Opens only on a tap, never by itself",
    "Always shows who the advertiser is",
    "Never looks like a message from a real person"
   ],
   "buyers": [
    "ai"
   ],
   "price": "CPA (sign-up)",
   "scene": "aicompanion"
  },
  {
   "id": "gamedemo",
   "name": "Game demo",
   "market": "playable ad",
   "cat": "interactive",
   "status": "built",
   "pitch": "A tap plays up to a minute of a game right in the card, then the visitor can play again or see the full game.",
   "points": [
    "Nothing of the game loads before the tap, and the card never changes size",
    "The game cannot open tabs, move the page or see which site it is on; it pauses when it leaves the screen",
    "Only games whose maker states that every character is clearly an adult; no betting and no prizes"
   ],
   "buyers": [
    "games"
   ],
   "price": "CPC, CPA",
   "scene": "gamedemo"
  },
  {
   "id": "gamesrow",
   "name": "Games row",
   "market": "game ads",
   "cat": "interactive",
   "status": "built",
   "pitch": "Three or four partner games side by side, each with where it runs and \"Free, with purchases\" or its price.",
   "points": [
    "Only games that run on the visitor's device; on a computer, an Android game can come with a code for the phone",
    "Always says when a game sells things inside, and the day a price was read",
    "Only games whose maker states that every character is clearly an adult; no betting and no prizes"
   ],
   "buyers": [
    "games"
   ],
   "price": "CPC, CPA (install)",
   "scene": "gamesrow"
  },
  {
   "id": "voicesample",
   "name": "Voice sample",
   "market": "audio sample card",
   "cat": "interactive",
   "status": "built",
   "pitch": "A slim card with a play button: \"Listen: 20 seconds\". A tap plays the start of a story, then the link to the brand.",
   "points": [
    "Never a sound without a tap",
    "Stops when the visitor leaves the tab, scrolls past it or starts a video",
    "A voice made with AI says so on the card"
   ],
   "buyers": [
    "ai",
    "vod"
   ],
   "price": "CPC, CPL",
   "scene": "voicesample"
  },
  {
   "id": "stories",
   "name": "Creator stories",
   "market": "stories",
   "cat": "interactive",
   "status": "adapt",
   "pitch": "A row of round creator avatars; a tap opens their short clips full screen, with ad frames between.",
   "points": [
    "Creators or studios as the sponsor of the row",
    "Swipe and hold to pause on phones",
    "Video ad frames up to 60 s"
   ],
   "buyers": [
    "vod",
    "cam"
   ],
   "price": "CPM, CPA",
   "scene": "stories"
  },
  {
   "id": "rewarded",
   "name": "Rewarded unlock",
   "market": "rewarded ad",
   "cat": "interactive",
   "status": "built",
   "pitch": "Watch one ad, get HD or 30 minutes without ads. The visitor chooses; nothing is locked by surprise.",
   "points": [
    "Offer shown before the ad, reward given at once",
    "Once per visit",
    "Pays more per visit where age checks cut traffic"
   ],
   "buyers": [
    "vod",
    "cam",
    "dating"
   ],
   "price": "CPM (higher), CPV",
   "scene": "rewarded"
  },
  {
   "id": "discreet",
   "name": "Discreet mode",
   "market": "brand safety",
   "cat": "interactive",
   "status": "built",
   "pitch": "Every creative on the page blurred until the visitor taps it. A site setting or a switch for the visitor.",
   "points": [
    "Covers live tiles, offer cards and network banners",
    "Advertiser name and \"Ad\" label stay readable",
    "A blurred ad is not counted as seen: honest to buyers"
   ],
   "buyers": [
    "site"
   ],
   "price": "Free feature",
   "scene": "discreet"
  },
  {
   "id": "aboutad",
   "name": "About this ad",
   "market": "ad info and choice",
   "cat": "interactive",
   "status": "built",
   "pitch": "A tap on the \"Ad\" label opens a small box: who pays, why the ad is here, and \"Show me fewer\" with six kinds of ads.",
   "points": [
    "A kind the visitor leaves out is left out of our own ad units, for 30 days",
    "The choice stays in the visitor's browser: it is never sent or counted by kind",
    "A report closes the ad at once and nothing on the page moves; ad-network banners are not covered, and the box says so"
   ],
   "buyers": [
    "site"
   ],
   "price": "Free feature",
   "scene": "aboutad"
  },
  {
   "id": "withoutads",
   "name": "Visits without ads",
   "market": "holdout test",
   "cat": "interactive",
   "status": "built",
   "pitch": "A small random share of visits gets none of our ads, so the site can see in its own statistics whether the ads make people leave.",
   "points": [
    "The site picks the share, up to half of the visits; the page looks as if our units were never there",
    "The page is told which group a visit is in; the site's own statistics do the counting",
    "The group is drawn anew for each visit and says nothing about the visitor"
   ],
   "buyers": [
    "site"
   ],
   "price": "Free feature",
   "scene": "withoutads"
  },
  {
   "id": "dco",
   "name": "Moment creatives",
   "market": "dynamic creative",
   "cat": "interactive",
   "status": "adapt",
   "pitch": "One campaign, the right picture for the moment: country, time of day and the page's category change the creative.",
   "points": [
    "Plummy targeting by country, device, time of day",
    "No cookies",
    "The advertiser uploads a few variants"
   ],
   "buyers": [
    "cam",
    "dating",
    "vod"
   ],
   "price": "CPM, CPA",
   "scene": "dco"
  },
  {
   "id": "survey",
   "name": "Ad survey",
   "market": "brand lift",
   "cat": "interactive",
   "status": "idea",
   "pitch": "One honest question from the brand after a view: \"Have you heard of Brand?\" Yes / No / Not sure.",
   "points": [
    "Never about the visitor's sex life, health or identity",
    "Answers counted only, no visitor id",
    "Closes with one tap, once a day"
   ],
   "buyers": [
    "toys",
    "vod",
    "ai",
    "dating"
   ],
   "price": "Flat fee per study",
   "scene": "survey"
  },
  {
   "id": "shopscene",
   "name": "Shop the scene",
   "market": "shoppable",
   "cat": "shop",
   "status": "built",
   "pitch": "Toy and lingerie shops tag products that fit the category, shown as small cards under the player or photo.",
   "points": [
    "Products by category, never by person",
    "Shop's own affiliate links",
    "Cards, no tags over people"
   ],
   "buyers": [
    "toys",
    "aff"
   ],
   "price": "CPA (sale)",
   "scene": "shopscene"
  },
  {
   "id": "shopphoto",
   "name": "Shop the photo",
   "market": "shoppable photo",
   "cat": "shop",
   "status": "built",
   "pitch": "Two or three small dots on a photo of a set. A tap on one opens the product: picture, name, price and shop.",
   "points": [
    "Only photos the shop or the site has listed, never a dot on a face",
    "No product loads before a tap; one tap hides the dots for the visit",
    "Works in galleries that swap their photos; every price with the day it was read"
   ],
   "buyers": [
    "toys",
    "aff"
   ],
   "price": "CPA (sale)",
   "scene": "shopphoto"
  },
  {
   "id": "productclip",
   "name": "Product clip",
   "market": "shoppable video",
   "cat": "shop",
   "status": "built",
   "pitch": "A tap plays a shop's short product video right in the card, with the price and a link to the shop under it.",
   "points": [
    "Nothing of the video loads before the tap; no sound until the visitor turns it on",
    "A product that fits the page's category comes first; the price always with the day it was read",
    "Only videos whose shop states that everybody in them is an adult, or that nobody is in them"
   ],
   "buyers": [
    "toys",
    "aff"
   ],
   "price": "CPC, CPA (sale)",
   "scene": "productclip"
  },
  {
   "id": "giftfinder",
   "name": "Gift finder",
   "market": "shopping guide",
   "cat": "shop",
   "status": "built",
   "pitch": "Two taps, who it is for and the budget, then up to three products with price and shop.",
   "points": [
    "The answers never leave the page",
    "Only answers that lead to a product are offered",
    "Every price with the day it was read"
   ],
   "buyers": [
    "toys",
    "aff"
   ],
   "price": "CPA (sale)",
   "scene": "giftfinder"
  },
  {
   "id": "carousel",
   "name": "Product carousel",
   "market": "product ads",
   "cat": "shop",
   "status": "adapt",
   "pitch": "A sideways row of products from one shop, on content and review pages.",
   "points": [
    "Content sites: reviews, guides",
    "Prices from the shop's feed",
    "Marked \"Ad · Shop name\""
   ],
   "buyers": [
    "toys",
    "aff"
   ],
   "price": "CPC, CPA",
   "scene": "carousel"
  },
  {
   "id": "toysync",
   "name": "Interactive toy sponsor",
   "market": "sponsorship",
   "cat": "shop",
   "status": "built",
   "pitch": "\"This video works with ...\": a line under videos the toy brand has synced, with the brand's offer.",
   "points": [
    "Only on videos the brand has synced",
    "One line plus a small card",
    "Sold per brand, flat or CPA"
   ],
   "buyers": [
    "toys"
   ],
   "price": "Flat fee, CPA",
   "scene": "toysync"
  },
  {
   "id": "pass",
   "name": "Ad-free pass",
   "market": "premium upsell",
   "cat": "shop",
   "status": "built",
   "pitch": "The site sells its own pass: no ads for a day, a week or a month. The money goes to the site.",
   "points": [
    "The site's own offer in our unit places",
    "Every unit stays off for pass holders",
    "Pays where age checks cut traffic"
   ],
   "buyers": [
    "site"
   ],
   "price": "Site's own price",
   "scene": "pass"
  },
  {
   "id": "compare",
   "name": "Comparison table",
   "market": "affiliate comparison",
   "cat": "shop",
   "status": "built",
   "pitch": "3-5 partner offers side by side on a review page: price, free trial, shipping, a button each.",
   "points": [
    "Facts from the partner feed, with their date",
    "No made-up ratings, never \"best\"",
    "Cards on phones"
   ],
   "buyers": [
    "aff",
    "dating",
    "toys",
    "vod"
   ],
   "price": "CPA, CPC",
   "scene": "compare"
  },
  {
   "id": "servicefinder",
   "name": "Service finder",
   "market": "service guide",
   "cat": "shop",
   "status": "built",
   "pitch": "Two quick questions about the service, such as \"Free to send messages\" or \"No app needed\", then up to three sites that state it.",
   "points": [
    "Questions about the service only, never about the visitor",
    "The answers never leave the page",
    "Facts from the partners with their date; no ratings, never \"best\""
   ],
   "buyers": [
    "dating",
    "ai",
    "cam",
    "aff"
   ],
   "price": "CPA (sign-up), CPC",
   "scene": "servicefinder"
  },
  {
   "id": "chapter",
   "name": "Chapter sponsor",
   "market": "story sponsorship",
   "cat": "shop",
   "status": "built",
   "pitch": "\"Chapter 4 is brought to you by Brand\", with a small card between chapters of a text story.",
   "points": [
    "Once per story page, before a chapter the reader has not reached yet",
    "Often the audio version or an AI companion",
    "Matched to the story's tags"
   ],
   "buyers": [
    "ai",
    "vod",
    "toys"
   ],
   "price": "Flat fee, CPA",
   "scene": "chapter"
  },
  {
   "id": "storypack",
   "name": "Story sponsor pack",
   "market": "story sponsorship / in-text",
   "cat": "shop",
   "status": "built",
   "pitch": "One brand sponsors a text story: \"Presented by Brand\" on a thin reading bar, and one or two booked words that open a small card.",
   "points": [
    "At most two words per story, each with a dotted underline; the card opens on a tap or under the mouse, and says \"Ad\"",
    "A booked word that looks like part of a name is skipped; the site's writers agree first",
    "The brand is not told which story is being read"
   ],
   "buyers": [
    "toys",
    "vod",
    "ai"
   ],
   "price": "Flat fee per story, CPC",
   "scene": "storypack"
  }
 ]
};
