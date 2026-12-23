'use strict';
const MANIFEST = 'flutter-app-manifest';
const TEMP = 'flutter-temp-cache';
const CACHE_NAME = 'flutter-app-cache';

const RESOURCES = {".git/COMMIT_EDITMSG": "73ab4bac6cacdaf89198e44e5a80510b",
".git/config": "582800b935b2e9278c90686959fa8d19",
".git/description": "a0a7c3fff21f2aea3cfa1d0316dd816c",
".git/HEAD": "cf7dd3ce51958c5f13fece957cc417fb",
".git/hooks/applypatch-msg.sample": "ce562e08d8098926a3862fc6e7905199",
".git/hooks/commit-msg.sample": "579a3c1e12a1e74a98169175fb913012",
".git/hooks/fsmonitor-watchman.sample": "a0b2633a2c8e97501610bd3f73da66fc",
".git/hooks/post-update.sample": "2b7ea5cee3c49ff53d41e00785eb974c",
".git/hooks/pre-applypatch.sample": "054f9ffb8bfe04a599751cc757226dda",
".git/hooks/pre-commit.sample": "5029bfab85b1c39281aa9697379ea444",
".git/hooks/pre-merge-commit.sample": "39cb268e2a85d436b9eb6f47614c3cbc",
".git/hooks/pre-push.sample": "2c642152299a94e05ea26eae11993b13",
".git/hooks/pre-rebase.sample": "56e45f2bcbc8226d2b4200f7c46371bf",
".git/hooks/pre-receive.sample": "2ad18ec82c20af7b5926ed9cea6aeedd",
".git/hooks/prepare-commit-msg.sample": "2b5c047bdb474555e1787db32b2d2fc5",
".git/hooks/push-to-checkout.sample": "c7ab00c7784efeadad3ae9b228d4b4db",
".git/hooks/sendemail-validate.sample": "4d67df3a8d5c98cb8565c07e42be0b04",
".git/hooks/update.sample": "647ae13c682f7827c22f5fc08a03674e",
".git/index": "e1cca42e4ee37af28f13811c21e91566",
".git/info/exclude": "036208b4a1ab4a235d75c181e685e5a3",
".git/logs/HEAD": "f42b7e0cd285fc710967060863b60a12",
".git/logs/refs/heads/main": "fa7e6653df0a5ccf308f75ac54de6290",
".git/logs/refs/remotes/origin/main": "182511c415f1e9873fc5d9dc55989b28",
".git/objects/01/76ebfda257f4a1266e2993788c043c2d11bb1a": "c91422e2d6185c5c3bf66f126c8cd4d5",
".git/objects/08/27c17254fd3959af211aaf91a82d3b9a804c2f": "360dc8df65dabbf4e7f858711c46cc09",
".git/objects/15/c3fb83d347ced1b436ab350117001ea863242f": "9267172076830a3573f3af7b7c31f4b5",
".git/objects/15/f8c79f2338686eaecd4ce3eabaa73a9fc088ba": "7bec1224e6b84477b1d0dd5b29be3153",
".git/objects/17/3f2d9bfa26df9e2a53b32832d668ac2fe4d426": "44b16b0cba6ffbb0a615a650011d3e5d",
".git/objects/17/ff235bbf1f745c17e2949aa1bc0ed62f076c91": "e661a4c113685b1533d43c3295b6a6c3",
".git/objects/1a/1936bafd47fcf0cd29a30f59496b9c0e35a732": "323a927531af24e6f9a79c4ebe965723",
".git/objects/1c/403dab70eb887a2bd5a68e21648333b983af73": "6075c61a6a16e41b00e6f1d992bae274",
".git/objects/1e/1caa7eaef2ef125ac44cfeddf9b5771ec63877": "fc4727d5b38d18ee7aa3c3596696fe40",
".git/objects/21/bb9fc0db9a106aafeaa4a46b5ad1f96b8334a9": "55427365db605f5ff81f2141ee31b445",
".git/objects/22/fc9ec2dd6d99226e6ede7fbf7f349c78ab06f7": "d5906f35640b60b8a37923b992535e45",
".git/objects/31/7b5b56985949583466f543cdb59e00a663d0a5": "0d86edfb8f85a119fb2c83594b961cfd",
".git/objects/33/4059df325a1e5d5d1462eaa7e01537b8009c58": "3fc3e46bd4eaab68241d6409f0f7a256",
".git/objects/34/2466adda521156aa14bad4f42ff3a3799ec2fb": "24e5e7c868a65aa144bf6c70b4fa7ab1",
".git/objects/3a/8cda5335b4b2a108123194b84df133bac91b23": "1636ee51263ed072c69e4e3b8d14f339",
".git/objects/46/4ab5882a2234c39b1a4dbad5feba0954478155": "2e52a767dc04391de7b4d0beb32e7fc4",
".git/objects/48/b25824e7a67cc3185fe2b8985112a4f3022940": "10cfaf998f203364827e7a92d98b688d",
".git/objects/4e/63d89b0998877b1e8c1754aa1c9b5f295558c8": "3cbb0af5ca6de92204def26e03c0075d",
".git/objects/4f/dbfb52a77ad68c8938f89d204c71e0082cbf5b": "9064a91ee79668237e31519ddca0e5fa",
".git/objects/51/03e757c71f2abfd2269054a790f775ec61ffa4": "d437b77e41df8fcc0c0e99f143adc093",
".git/objects/55/cf39ebe11507ad105afbf775d50a775a0ace1a": "10717d3f8fb47beed3b92f81d91bb97d",
".git/objects/5a/53a5b1d9b1adf911a66c483b144f4afcb9d8d4": "89c7ee35d7a39e909a9b46651a2f07e2",
".git/objects/5b/02619331de854aa41d311e494ec17ea7111bf4": "e9ca141b94035b41ece7f4adae852d07",
".git/objects/5f/4a71217d85f13bb50ab0b160421ad287316cdc": "733294fed9944d3d2923783b01d59e25",
".git/objects/66/df22e26041221089b6a0bcad45c91e42cb1548": "9921b93461b61bc81e1a8af238f47159",
".git/objects/68/43fddc6aef172d5576ecce56160b1c73bc0f85": "2a91c358adf65703ab820ee54e7aff37",
".git/objects/69/dd618354fa4dade8a26e0fd18f5e87dd079236": "8cc17911af57a5f6dc0b9ee255bb1a93",
".git/objects/6b/9862a1351012dc0f337c9ee5067ed3dbfbb439": "85896cd5fba127825eb58df13dfac82b",
".git/objects/6f/7661bc79baa113f478e9a717e0c4959a3f3d27": "985be3a6935e9d31febd5205a9e04c4e",
".git/objects/70/1e650940695cf3abcb127660550367ed47aeae": "b1811d7b9d5c35ec8f386a2f45e92e21",
".git/objects/73/312aef571ed0a8e52b4edb3200a8a35b4fd60a": "49cecc3eb650b161405ca8e834ba423a",
".git/objects/74/a931198a951da0e07ea7740fefac13572e0e99": "8cf74b13813c659a696216906761b743",
".git/objects/7c/3463b788d022128d17b29072564326f1fd8819": "37fee507a59e935fc85169a822943ba2",
".git/objects/82/bc9a58e9d005348ac522de60044bd2aba3bf0f": "206bea03b5ae353712a64634d4f5be5d",
".git/objects/84/42935ec26e65f19aca44aa835398701c1c4a65": "8acf7e45eccb17f4cb0fdb6b5d3206e0",
".git/objects/84/caffb9f569d71c1571b853ff641266bec797a4": "cd154b362b2cb6a9ef9120e2ba3e409d",
".git/objects/85/63aed2175379d2e75ec05ec0373a302730b6ad": "997f96db42b2dde7c208b10d023a5a8e",
".git/objects/8e/21753cdb204192a414b235db41da6a8446c8b4": "1e467e19cabb5d3d38b8fe200c37479e",
".git/objects/8e/97fabd447df8955b96a7aaf77e49c3e4b50fe9": "5305130c24a35bb192f76daca925f7eb",
".git/objects/8f/e7af5a3e840b75b70e59c3ffda1b58e84a5a1c": "e3695ae5742d7e56a9c696f82745288d",
".git/objects/93/518ef77468ac5ae9a593ad590bd3315af02bbf": "f38c47f1b3572713595a488fae390498",
".git/objects/93/b363f37b4951e6c5b9e1932ed169c9928b1e90": "c8d74fb3083c0dc39be8cff78a1d4dd5",
".git/objects/9a/78812a42742f6980d2b03bd4005143192e8cf4": "419fd9e27c84100108ff30f1b1e937b1",
".git/objects/9e/25bb25feb4732e541a18fded1d22acb3fff024": "ec45a496befd4b859d5d4224ebb6ec5c",
".git/objects/a3/e25ce0c2975c8d45444b347f4f348823ae31da": "acbf843d43c8a5e308caf33e5c4c65d2",
".git/objects/a7/3f4b23dde68ce5a05ce4c658ccd690c7f707ec": "ee275830276a88bac752feff80ed6470",
".git/objects/ad/123f45a66e882af8d6a8ecb537ec6b773241f7": "f8d8a14b7172fbdd5c050705048acc18",
".git/objects/ad/ced61befd6b9d30829511317b07b72e66918a1": "37e7fcca73f0b6930673b256fac467ae",
".git/objects/b7/db5861cda051fffda354eff133128c95dea5b8": "2a12ada96f41195cece1e425a9b6d702",
".git/objects/b9/3e39bd49dfaf9e225bb598cd9644f833badd9a": "666b0d595ebbcc37f0c7b61220c18864",
".git/objects/b9/6d59495c4235537ee37f4edb8647897eacceb0": "9c1837a9e7de9a9cba27f38aa8e6ef19",
".git/objects/c8/3af99da428c63c1f82efdcd11c8d5297bddb04": "144ef6d9a8ff9a753d6e3b9573d5242f",
".git/objects/cf/2c92b1c647d34278c47ef640426b69bfe17b4a": "6e64afe408117583f37c3e98b6eb73ee",
".git/objects/d4/3532a2348cc9c26053ddb5802f0e5d4b8abc05": "3dad9b209346b1723bb2cc68e7e42a44",
".git/objects/d7/7cfefdbe249b8bf90ce8244ed8fc1732fe8f73": "9c0876641083076714600718b0dab097",
".git/objects/d9/5b1d3499b3b3d3989fa2a461151ba2abd92a07": "a072a09ac2efe43c8d49b7356317e52e",
".git/objects/d9/c435f3a1d371daa7e21f9106341909818916a2": "2cb43ac414841327830d601aa3f1f7fe",
".git/objects/dc/1b8566e8114f79efc9b8b988226015aa6f85a8": "438162a8d5b55027a96d6d321ebc6c6e",
".git/objects/dd/45515c29e10d9e54fa4d4338edd18afcf96bc0": "1fd9cf36002abfe5b8fec52fa040b6c4",
".git/objects/e2/e844bd1aaf73b18c0bde6a3c1bdfe2de009c60": "77ae1aea39b7e3b45692f1ab6a7326ce",
".git/objects/e9/94225c71c957162e2dcc06abe8295e482f93a2": "2eed33506ed70a5848a0b06f5b754f2c",
".git/objects/ea/51ee84ebf8d81d498600f1d8f3dc13df02b4f6": "045f0f3a70edb21267d7a6a999f961d7",
".git/objects/ec/5571263482889694e86384541ee46ec6366c6a": "b4edc762b983cc6513955853dab748eb",
".git/objects/f0/f466ecc0fc19daa8bae3f79152c8714fff60d2": "8a4740d3cdaeaf3d4fad44bc68541a85",
".git/objects/f3/3e0726c3581f96c51f862cf61120af36599a32": "afcaefd94c5f13d3da610e0defa27e50",
".git/objects/f3/8e16933a4837ca53eaa3b2be9778bbbd70d174": "805261ab1a5efa1f8ba2e9723548ee1c",
".git/objects/f5/72b90ef57ee79b82dd846c6871359a7cb10404": "e68f5265f0bb82d792ff536dcb99d803",
".git/objects/f6/e6c75d6f1151eeb165a90f04b4d99effa41e83": "95ea83d65d44e4c524c6d51286406ac8",
".git/objects/f8/b7ae9e1f317760fda99e4e9b1dc04e54017905": "0caa99fa4924554980dd7b48d8a81785",
".git/objects/fd/05cfbc927a4fedcbe4d6d4b62e2c1ed8918f26": "5675c69555d005a1a244cc8ba90a402c",
".git/refs/heads/main": "8ee12bc80ed7e0a8042bfa56a21e9ab2",
".git/refs/remotes/origin/main": "8ee12bc80ed7e0a8042bfa56a21e9ab2",
"assets/AssetManifest.bin": "693635b5258fe5f1cda720cf224f158c",
"assets/AssetManifest.bin.json": "69a99f98c8b1fb8111c5fb961769fcd8",
"assets/FontManifest.json": "dc3d03800ccca4601324923c0b1d6d57",
"assets/fonts/MaterialIcons-Regular.otf": "e073e458e6278aa0fe7949bea3277a92",
"assets/NOTICES": "01cb858500325884de316b14df43836c",
"assets/packages/cupertino_icons/assets/CupertinoIcons.ttf": "33b7d9392238c04c131b6ce224e13711",
"assets/shaders/ink_sparkle.frag": "ecc85a2e95f5e9f53123dcaf8cb9b6ce",
"assets/shaders/stretch_effect.frag": "40d68efbbf360632f614c731219e95f0",
"canvaskit/canvaskit.js": "8331fe38e66b3a898c4f37648aaf7ee2",
"canvaskit/canvaskit.js.symbols": "a3c9f77715b642d0437d9c275caba91e",
"canvaskit/canvaskit.wasm": "9b6a7830bf26959b200594729d73538e",
"canvaskit/chromium/canvaskit.js": "a80c765aaa8af8645c9fb1aae53f9abf",
"canvaskit/chromium/canvaskit.js.symbols": "e2d09f0e434bc118bf67dae526737d07",
"canvaskit/chromium/canvaskit.wasm": "a726e3f75a84fcdf495a15817c63a35d",
"canvaskit/skwasm.js": "8060d46e9a4901ca9991edd3a26be4f0",
"canvaskit/skwasm.js.symbols": "3a4aadf4e8141f284bd524976b1d6bdc",
"canvaskit/skwasm.wasm": "7e5f3afdd3b0747a1fd4517cea239898",
"canvaskit/skwasm_heavy.js": "740d43a6b8240ef9e23eed8c48840da4",
"canvaskit/skwasm_heavy.js.symbols": "0755b4fb399918388d71b59ad390b055",
"canvaskit/skwasm_heavy.wasm": "b0be7910760d205ea4e011458df6ee01",
"favicon.png": "111ea49a84fabf8c517616cb88d8c9ba",
"flutter.js": "24bc71911b75b5f8135c949e27a2984e",
"flutter_bootstrap.js": "6870a2f1af0eb2c5a9dab0a04d49d1f4",
"icons/Icon-192.png": "7748391fc8a5d01f34781d35df674ad9",
"icons/Icon-512.png": "1ecf682dd5a047eb16fe436e7da3ec99",
"icons/Icon-maskable-192.png": "7748391fc8a5d01f34781d35df674ad9",
"icons/Icon-maskable-512.png": "1ecf682dd5a047eb16fe436e7da3ec99",
"index.html": "8573012d236629676505fdc08f27c467",
"/": "8573012d236629676505fdc08f27c467",
"main.dart.js": "49ff84c8725433841db806133c9d574e",
"manifest.json": "3a2d5ff97dcf55b3f991f16253d22c09",
"splash/img/light-background.png": "2e0e5d1206fcf9b40578b9698d87f067",
"version.json": "772cc4b1d80bc063b06d7ae410e9550b"};
// The application shell files that are downloaded before a service worker can
// start.
const CORE = ["main.dart.js",
"index.html",
"flutter_bootstrap.js",
"assets/AssetManifest.bin.json",
"assets/FontManifest.json"];

// During install, the TEMP cache is populated with the application shell files.
self.addEventListener("install", (event) => {
  self.skipWaiting();
  return event.waitUntil(
    caches.open(TEMP).then((cache) => {
      return cache.addAll(
        CORE.map((value) => new Request(value, {'cache': 'reload'})));
    })
  );
});
// During activate, the cache is populated with the temp files downloaded in
// install. If this service worker is upgrading from one with a saved
// MANIFEST, then use this to retain unchanged resource files.
self.addEventListener("activate", function(event) {
  return event.waitUntil(async function() {
    try {
      var contentCache = await caches.open(CACHE_NAME);
      var tempCache = await caches.open(TEMP);
      var manifestCache = await caches.open(MANIFEST);
      var manifest = await manifestCache.match('manifest');
      // When there is no prior manifest, clear the entire cache.
      if (!manifest) {
        await caches.delete(CACHE_NAME);
        contentCache = await caches.open(CACHE_NAME);
        for (var request of await tempCache.keys()) {
          var response = await tempCache.match(request);
          await contentCache.put(request, response);
        }
        await caches.delete(TEMP);
        // Save the manifest to make future upgrades efficient.
        await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
        // Claim client to enable caching on first launch
        self.clients.claim();
        return;
      }
      var oldManifest = await manifest.json();
      var origin = self.location.origin;
      for (var request of await contentCache.keys()) {
        var key = request.url.substring(origin.length + 1);
        if (key == "") {
          key = "/";
        }
        // If a resource from the old manifest is not in the new cache, or if
        // the MD5 sum has changed, delete it. Otherwise the resource is left
        // in the cache and can be reused by the new service worker.
        if (!RESOURCES[key] || RESOURCES[key] != oldManifest[key]) {
          await contentCache.delete(request);
        }
      }
      // Populate the cache with the app shell TEMP files, potentially overwriting
      // cache files preserved above.
      for (var request of await tempCache.keys()) {
        var response = await tempCache.match(request);
        await contentCache.put(request, response);
      }
      await caches.delete(TEMP);
      // Save the manifest to make future upgrades efficient.
      await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
      // Claim client to enable caching on first launch
      self.clients.claim();
      return;
    } catch (err) {
      // On an unhandled exception the state of the cache cannot be guaranteed.
      console.error('Failed to upgrade service worker: ' + err);
      await caches.delete(CACHE_NAME);
      await caches.delete(TEMP);
      await caches.delete(MANIFEST);
    }
  }());
});
// The fetch handler redirects requests for RESOURCE files to the service
// worker cache.
self.addEventListener("fetch", (event) => {
  if (event.request.method !== 'GET') {
    return;
  }
  var origin = self.location.origin;
  var key = event.request.url.substring(origin.length + 1);
  // Redirect URLs to the index.html
  if (key.indexOf('?v=') != -1) {
    key = key.split('?v=')[0];
  }
  if (event.request.url == origin || event.request.url.startsWith(origin + '/#') || key == '') {
    key = '/';
  }
  // If the URL is not the RESOURCE list then return to signal that the
  // browser should take over.
  if (!RESOURCES[key]) {
    return;
  }
  // If the URL is the index.html, perform an online-first request.
  if (key == '/') {
    return onlineFirst(event);
  }
  event.respondWith(caches.open(CACHE_NAME)
    .then((cache) =>  {
      return cache.match(event.request).then((response) => {
        // Either respond with the cached resource, or perform a fetch and
        // lazily populate the cache only if the resource was successfully fetched.
        return response || fetch(event.request).then((response) => {
          if (response && Boolean(response.ok)) {
            cache.put(event.request, response.clone());
          }
          return response;
        });
      })
    })
  );
});
self.addEventListener('message', (event) => {
  // SkipWaiting can be used to immediately activate a waiting service worker.
  // This will also require a page refresh triggered by the main worker.
  if (event.data === 'skipWaiting') {
    self.skipWaiting();
    return;
  }
  if (event.data === 'downloadOffline') {
    downloadOffline();
    return;
  }
});
// Download offline will check the RESOURCES for all files not in the cache
// and populate them.
async function downloadOffline() {
  var resources = [];
  var contentCache = await caches.open(CACHE_NAME);
  var currentContent = {};
  for (var request of await contentCache.keys()) {
    var key = request.url.substring(origin.length + 1);
    if (key == "") {
      key = "/";
    }
    currentContent[key] = true;
  }
  for (var resourceKey of Object.keys(RESOURCES)) {
    if (!currentContent[resourceKey]) {
      resources.push(resourceKey);
    }
  }
  return contentCache.addAll(resources);
}
// Attempt to download the resource online before falling back to
// the offline cache.
function onlineFirst(event) {
  return event.respondWith(
    fetch(event.request).then((response) => {
      return caches.open(CACHE_NAME).then((cache) => {
        cache.put(event.request, response.clone());
        return response;
      });
    }).catch((error) => {
      return caches.open(CACHE_NAME).then((cache) => {
        return cache.match(event.request).then((response) => {
          if (response != null) {
            return response;
          }
          throw error;
        });
      });
    })
  );
}
