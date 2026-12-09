export type Genre = 'horror' | 'noir' | 'comedy' | 'scifi' | 'silent' | 'animation' | 'short' | 'drama' | 'documentary';

export interface Film {
  /** URL-safe id, also the route segment (/watch/:id) */
  id: string;
  title: string;
  year: number;
  director: string;
  genres: Genre[];
  /** Length in seconds, measured from the video file */
  runtime: number;
  synopsis: string;
  /** Direct MP4 (H.264 + AAC) on the legal host */
  video: string;
  /** 1280x720 frame grabbed from the film */
  still: string;
  /** 640x360 version of the same frame for cards */
  stillSmall: string;
  /** Where the hero preview starts, in seconds */
  previewStart: number;
  /** Page for the source item (licence and file list) */
  source: string;
  /** Plain language licence basis */
  license: string;
  licenseUrl: string;
  /** True when the source video is 720p or higher */
  hd: boolean;
  /** Shown in the rotating hero */
  featured: boolean;
}

export const films: Film[] = [
  {
      "id": "night-of-the-living-dead",
      "title": "Night of the Living Dead",
      "year": 1968,
      "director": "George A. Romero",
      "genres": [
          "horror"
      ],
      "runtime": 5732,
      "synopsis": "Strangers barricade themselves inside a Pennsylvania farmhouse as the dead rise and close in. The low budget film that invented the modern zombie.",
      "video": "https://archive.org/download/night_of_the_living_dead_dvd/Night.mp4",
      "still": "/stills/night-of-the-living-dead.jpg",
      "stillSmall": "/stills/night-of-the-living-dead-sm.jpg",
      "previewStart": 3783,
      "source": "https://archive.org/details/night_of_the_living_dead_dvd",
      "license": "Public domain. Released in 1968 without a copyright notice.",
      "licenseUrl": "http://creativecommons.org/licenses/publicdomain/",
      "featured": true,
      "hd": false
  },
  {
      "id": "nosferatu",
      "title": "Nosferatu",
      "year": 1922,
      "director": "F. W. Murnau",
      "genres": [
          "horror",
          "silent"
      ],
      "runtime": 4752,
      "synopsis": "A young estate agent travels to the castle of Count Orlok, who follows him home on a ship full of rats and plague.",
      "video": "https://archive.org/download/nosferatu-1922_202504/Nosferatu%20%281922%29.mp4",
      "still": "/stills/nosferatu.jpg",
      "stillSmall": "/stills/nosferatu-sm.jpg",
      "previewStart": 2375,
      "source": "https://archive.org/details/nosferatu-1922_202504",
      "license": "Public domain in the US. Released in 1922.",
      "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/",
      "featured": false,
      "hd": false
  },
  {
      "id": "caligari",
      "title": "The Cabinet of Dr. Caligari",
      "year": 1920,
      "director": "Robert Wiene",
      "genres": [
          "horror",
          "silent"
      ],
      "runtime": 3061,
      "synopsis": "A sinister showman and his sleepwalker are suspected of a string of murders in a town of crooked, painted streets.",
      "video": "https://archive.org/download/DasKabinettdesDoktorCaligariTheCabinetofDrCaligari/The_Cabinet_of_Dr._Caligari_512kb.mp4",
      "still": "/stills/caligari.jpg",
      "stillSmall": "/stills/caligari-sm.jpg",
      "previewStart": 1530,
      "source": "https://archive.org/details/DasKabinettdesDoktorCaligariTheCabinetofDrCaligari",
      "license": "Public domain in the US. Released in 1920.",
      "licenseUrl": "http://creativecommons.org/licenses/publicdomain/",
      "featured": false,
      "hd": false
  },
  {
      "id": "carnival-of-souls",
      "title": "Carnival of Souls",
      "year": 1962,
      "director": "Herk Harvey",
      "genres": [
          "horror"
      ],
      "runtime": 4980,
      "synopsis": "After surviving a car crash, a church organist is drawn to an abandoned lakeside pavilion and the pale figures waiting there.",
      "video": "https://archive.org/download/CarnivalofSouls/CarnivalOfSouls.mp4",
      "still": "/stills/carnival-of-souls.jpg",
      "stillSmall": "/stills/carnival-of-souls-sm.jpg",
      "previewStart": 3286,
      "source": "https://archive.org/details/CarnivalofSouls",
      "license": "Public domain. Released in 1962 without a copyright notice.",
      "licenseUrl": "http://creativecommons.org/licenses/publicdomain/",
      "featured": false,
      "hd": false
  },
  {
      "id": "house-on-haunted-hill",
      "title": "House on Haunted Hill",
      "year": 1959,
      "director": "William Castle",
      "genres": [
          "horror"
      ],
      "runtime": 4483,
      "synopsis": "A millionaire offers five strangers ten thousand dollars each to survive one night in a mansion with a murderous past. Starring Vincent Price.",
      "video": "https://archive.org/download/The_House_On_Haunted_Hill/The_House_On_Haunted_Hill.mp4",
      "still": "/stills/house-on-haunted-hill.jpg",
      "stillSmall": "/stills/house-on-haunted-hill-sm.jpg",
      "previewStart": 806,
      "source": "https://archive.org/details/The_House_On_Haunted_Hill",
      "license": "Public domain. The copyright was not renewed.",
      "licenseUrl": "http://creativecommons.org/licenses/publicdomain/",
      "featured": false,
      "hd": false
  },
  {
      "id": "last-man-on-earth",
      "title": "The Last Man on Earth",
      "year": 1964,
      "director": "Ubaldo Ragona, Sidney Salkow",
      "genres": [
          "horror",
          "scifi"
      ],
      "runtime": 5206,
      "synopsis": "Vincent Price is the only survivor of a plague that turned everyone else into vampires. By day he hunts. By night he hides.",
      "video": "https://archive.org/download/the-last-man-on-earth-1964_20251031/The%20Last%20Man%20on%20Earth%20-%201964/The%20Last%20Man%20on%20Earth%20-%201964.mp4",
      "still": "/stills/last-man-on-earth.jpg",
      "stillSmall": "/stills/last-man-on-earth-sm.jpg",
      "previewStart": 2602,
      "source": "https://archive.org/details/the-last-man-on-earth-1964_20251031",
      "license": "Public domain. Released in 1964 without a valid copyright notice.",
      "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
      "featured": false,
      "hd": true
  },
  {
      "id": "detour",
      "title": "Detour",
      "year": 1945,
      "director": "Edgar G. Ulmer",
      "genres": [
          "noir"
      ],
      "runtime": 4058,
      "synopsis": "A nightclub pianist hitchhikes across the country to reach the woman he loves, and one bad decision leads to the next.",
      "video": "https://archive.org/download/Detour/Detour.mp4",
      "still": "/stills/detour.jpg",
      "stillSmall": "/stills/detour-sm.jpg",
      "previewStart": 1339,
      "source": "https://archive.org/details/Detour",
      "license": "Public domain. The copyright was not renewed.",
      "licenseUrl": "http://creativecommons.org/licenses/publicdomain/",
      "featured": false,
      "hd": false
  },
  {
      "id": "scarlet-street",
      "title": "Scarlet Street",
      "year": 1945,
      "director": "Fritz Lang",
      "genres": [
          "noir"
      ],
      "runtime": 6086,
      "synopsis": "A lonely cashier who paints on Sundays falls for a woman who, with her ruthless boyfriend, plans to take him for everything.",
      "video": "https://archive.org/download/ScarletStreet/Scarlet_Street.mp4",
      "still": "/stills/scarlet-street.jpg",
      "stillSmall": "/stills/scarlet-street-sm.jpg",
      "previewStart": 2008,
      "source": "https://archive.org/details/ScarletStreet",
      "license": "Public domain. The copyright was not renewed.",
      "licenseUrl": "http://creativecommons.org/licenses/publicdomain/",
      "featured": false,
      "hd": false
  },
  {
      "id": "the-stranger",
      "title": "The Stranger",
      "year": 1946,
      "director": "Orson Welles",
      "genres": [
          "noir"
      ],
      "runtime": 5473,
      "synopsis": "A war crimes investigator hunts a Nazi fugitive who is hiding in plain sight as a teacher in a quiet Connecticut town.",
      "video": "https://archive.org/download/TheStranger_0/The_Stranger.mp4",
      "still": "/stills/the-stranger.jpg",
      "stillSmall": "/stills/the-stranger-sm.jpg",
      "previewStart": 2736,
      "source": "https://archive.org/details/TheStranger_0",
      "license": "Public domain. The copyright was not renewed.",
      "licenseUrl": "http://creativecommons.org/licenses/publicdomain/",
      "featured": false,
      "hd": false
  },
  {
      "id": "doa",
      "title": "D.O.A.",
      "year": 1949,
      "director": "Rudolph Maté",
      "genres": [
          "noir"
      ],
      "runtime": 5004,
      "synopsis": "A man walks into a police station to report a murder. His own. He has been poisoned and has only days to find out who did it.",
      "video": "https://archive.org/download/d.-o.-a.-1950/D.O.A.%20%281949%29.mp4",
      "still": "/stills/doa.jpg",
      "stillSmall": "/stills/doa-sm.jpg",
      "previewStart": 900,
      "source": "https://archive.org/details/d.-o.-a.-1950",
      "license": "Public domain. The copyright was not renewed.",
      "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/",
      "featured": false,
      "hd": true
  },
  {
      "id": "charade",
      "title": "Charade",
      "year": 1963,
      "director": "Stanley Donen",
      "genres": [
          "noir",
          "comedy"
      ],
      "runtime": 6785,
      "synopsis": "After her husband is murdered, a woman in Paris is chased by men who want his stolen fortune, and helped by a charming stranger she cannot quite trust. Cary Grant and Audrey Hepburn.",
      "video": "https://archive.org/download/charade-1963-cary-grant-audrey-hepburn-comedy-mystery-romance-thriller-full-movie/Charade_READY.mp4",
      "still": "/stills/charade.jpg",
      "stillSmall": "/stills/charade-sm.jpg",
      "previewStart": 4478,
      "source": "https://archive.org/details/charade-1963-cary-grant-audrey-hepburn-comedy-mystery-romance-thriller-full-movie",
      "license": "Public domain. Released in 1963 without a valid copyright notice.",
      "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/",
      "featured": true,
      "hd": true
  },
  {
      "id": "his-girl-friday",
      "title": "His Girl Friday",
      "year": 1940,
      "director": "Howard Hawks",
      "genres": [
          "comedy"
      ],
      "runtime": 5505,
      "synopsis": "A fast talking newspaper editor schemes to stop his star reporter, who is also his ex wife, from remarrying by handing her the story of the year.",
      "video": "https://archive.org/download/his_girl_friday/his_girl_friday.mp4",
      "still": "/stills/his-girl-friday.jpg",
      "stillSmall": "/stills/his-girl-friday-sm.jpg",
      "previewStart": 990,
      "source": "https://archive.org/details/his_girl_friday",
      "license": "Public domain. The copyright was not renewed.",
      "licenseUrl": "http://creativecommons.org/licenses/publicdomain/",
      "featured": false,
      "hd": false
  },
  {
      "id": "little-shop-of-horrors",
      "title": "The Little Shop of Horrors",
      "year": 1960,
      "director": "Roger Corman",
      "genres": [
          "comedy",
          "horror"
      ],
      "runtime": 4386,
      "synopsis": "A clumsy young florist grows a strange plant that talks, sings, and only eats one thing: people.",
      "video": "https://archive.org/download/The.Little.Shop.of.Horrors.60/The.Little.Shop.of.Horrors.60.mp4",
      "still": "/stills/little-shop-of-horrors.jpg",
      "stillSmall": "/stills/little-shop-of-horrors-sm.jpg",
      "previewStart": 789,
      "source": "https://archive.org/details/The.Little.Shop.of.Horrors.60",
      "license": "Public domain. Released in 1960 without a copyright notice.",
      "licenseUrl": "http://creativecommons.org/publicdomain/zero/1.0/",
      "featured": false,
      "hd": false
  },
  {
      "id": "sherlock-jr",
      "title": "Sherlock Jr.",
      "year": 1924,
      "director": "Buster Keaton",
      "genres": [
          "comedy",
          "silent"
      ],
      "runtime": 2674,
      "synopsis": "A small town projectionist who dreams of being a great detective falls asleep at work and walks right into the movie on the screen.",
      "video": "https://archive.org/download/sherlockjr1924_201909/Sherlock%20Jr.%20-%20Buster%20Keaton%20%281924%29%20HD%20%5B720p%5D.mp4",
      "still": "/stills/sherlock-jr.jpg",
      "stillSmall": "/stills/sherlock-jr-sm.jpg",
      "previewStart": 481,
      "source": "https://archive.org/details/sherlockjr1924_201909",
      "license": "Public domain in the US. Released in 1924.",
      "licenseUrl": "http://creativecommons.org/publicdomain/mark/1.0/",
      "featured": false,
      "hd": true
  },
  {
      "id": "the-general",
      "title": "The General",
      "year": 1926,
      "director": "Buster Keaton, Clyde Bruckman",
      "genres": [
          "comedy",
          "silent"
      ],
      "runtime": 4724,
      "synopsis": "A train engineer chases his stolen locomotive, and the woman he loves, deep behind enemy lines. This copy has no soundtrack.",
      "video": "https://archive.org/download/The_General_Buster_Keaton/The_General.mp4",
      "still": "/stills/the-general.jpg",
      "stillSmall": "/stills/the-general-sm.jpg",
      "previewStart": 850,
      "source": "https://archive.org/details/The_General_Buster_Keaton",
      "license": "Public domain in the US. Released in 1926.",
      "licenseUrl": "http://creativecommons.org/licenses/publicdomain/",
      "featured": false,
      "hd": false
  },
  {
      "id": "safety-last",
      "title": "Safety Last!",
      "year": 1923,
      "director": "Fred C. Newmeyer, Sam Taylor",
      "genres": [
          "comedy",
          "silent"
      ],
      "runtime": 4433,
      "synopsis": "To impress his girlfriend, a shop clerk agrees to climb the outside of a twelve storey department store. Harold Lloyd and the famous clock.",
      "video": "https://archive.org/download/safety-last-final_202506/Safety%20Last%21%20Final.mp4",
      "still": "/stills/safety-last.jpg",
      "stillSmall": "/stills/safety-last-sm.jpg",
      "previewStart": 2925,
      "source": "https://archive.org/details/safety-last-final_202506",
      "license": "Public domain in the US. Released in 1923.",
      "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/",
      "featured": false,
      "hd": false
  },
  {
      "id": "plan-9",
      "title": "Plan 9 from Outer Space",
      "year": 1959,
      "director": "Edward D. Wood Jr.",
      "genres": [
          "scifi"
      ],
      "runtime": 4747,
      "synopsis": "Aliens raise the dead to stop humanity from building a doomsday weapon. Often called the best worst movie ever made.",
      "video": "https://archive.org/download/plan-9-from-outer-space_202009/Plan%209%20from%20Outer%20Space.mp4",
      "still": "/stills/plan-9.jpg",
      "stillSmall": "/stills/plan-9-sm.jpg",
      "previewStart": 1566,
      "source": "https://archive.org/details/plan-9-from-outer-space_202009",
      "license": "Public domain. The copyright was not renewed.",
      "licenseUrl": "http://creativecommons.org/publicdomain/mark/1.0/",
      "featured": false,
      "hd": true
  },
  {
      "id": "teenagers-from-outer-space",
      "title": "Teenagers from Outer Space",
      "year": 1959,
      "director": "Tom Graeff",
      "genres": [
          "scifi"
      ],
      "runtime": 5129,
      "synopsis": "A young alien turns against his crew when they plan to use Earth as a ranch for their giant monsters.",
      "video": "https://archive.org/download/teenagers_from_outerspace/Teenagers_from_Outer_Space.mp4",
      "still": "/stills/teenagers-from-outer-space.jpg",
      "stillSmall": "/stills/teenagers-from-outer-space-sm.jpg",
      "previewStart": 1692,
      "source": "https://archive.org/details/teenagers_from_outerspace",
      "license": "Public domain. Released in 1959 without a valid copyright notice.",
      "licenseUrl": "http://creativecommons.org/licenses/publicdomain/",
      "featured": false,
      "hd": false
  },
  {
      "id": "trip-to-the-moon",
      "title": "A Trip to the Moon",
      "year": 1902,
      "director": "Georges Méliès",
      "genres": [
          "scifi",
          "silent",
          "short"
      ],
      "runtime": 932,
      "synopsis": "A group of astronomers fire a capsule into the eye of the Moon in the most famous image of early cinema.",
      "video": "https://archive.org/download/le-voyage-dans-la-lune-1902-georges-melies/Le%20Voyage%20Dans%20La%20Lune%20-%20%281902%29%20-%20Georges%20M%C3%A9li%C3%A8s.mp4",
      "still": "/stills/trip-to-the-moon.jpg",
      "stillSmall": "/stills/trip-to-the-moon-sm.jpg",
      "previewStart": 465,
      "source": "https://archive.org/details/le-voyage-dans-la-lune-1902-georges-melies",
      "license": "Public domain. Released in 1902.",
      "licenseUrl": "http://creativecommons.org/publicdomain/mark/1.0/",
      "featured": false,
      "hd": false
  },
  {
      "id": "big-buck-bunny",
      "title": "Big Buck Bunny",
      "year": 2008,
      "director": "Sacha Goedegebure",
      "genres": [
          "animation",
          "short"
      ],
      "runtime": 597,
      "synopsis": "A gentle giant of a rabbit has had enough of three bullying rodents, and plans a very creative revenge.",
      "video": "https://archive.org/download/BigBuckBunny_124/Content/big_buck_bunny_720p_surround.mp4",
      "still": "/stills/big-buck-bunny.jpg",
      "stillSmall": "/stills/big-buck-bunny-sm.jpg",
      "previewStart": 107,
      "source": "https://archive.org/details/BigBuckBunny_124",
      "license": "CC BY 3.0. Blender Foundation, peach.blender.org",
      "licenseUrl": "http://creativecommons.org/licenses/by/3.0/",
      "featured": false,
      "hd": false
  },
  {
      "id": "sintel",
      "title": "Sintel",
      "year": 2010,
      "director": "Colin Levy",
      "genres": [
          "animation",
          "short"
      ],
      "runtime": 888,
      "synopsis": "A lone young woman crosses a harsh world in search of the baby dragon she once rescued and raised.",
      "video": "https://archive.org/download/Sintel/sintel-2048-stereo.mp4",
      "still": "/stills/sintel.jpg",
      "stillSmall": "/stills/sintel-sm.jpg",
      "previewStart": 293,
      "source": "https://archive.org/details/Sintel",
      "license": "CC BY 3.0. Blender Foundation, durian.blender.org",
      "licenseUrl": "http://creativecommons.org/licenses/by/3.0/",
      "featured": true,
      "hd": true
  },
  {
      "id": "tears-of-steel",
      "title": "Tears of Steel",
      "year": 2012,
      "director": "Ian Hubert",
      "genres": [
          "scifi",
          "short"
      ],
      "runtime": 734,
      "synopsis": "In a future Amsterdam, a group of scientists try to save the world from robots by restaging one bad breakup.",
      "video": "https://archive.org/download/Tears-of-Steel/tears_of_steel_720p.mp4",
      "still": "/stills/tears-of-steel.jpg",
      "stillSmall": "/stills/tears-of-steel-sm.jpg",
      "previewStart": 242,
      "source": "https://archive.org/details/Tears-of-Steel",
      "license": "CC BY 3.0. Blender Foundation, mango.blender.org",
      "licenseUrl": "http://creativecommons.org/licenses/by/3.0/",
      "featured": false,
      "hd": false
  },
  {
      "id": "elephants-dream",
      "title": "Elephants Dream",
      "year": 2006,
      "director": "Bassam Kurdali",
      "genres": [
          "animation",
          "short"
      ],
      "runtime": 654,
      "synopsis": "Two men explore a strange, endless machine that only one of them believes in. The very first Blender open movie.",
      "video": "https://archive.org/download/ElephantsDream/ed_hd.mp4",
      "still": "/stills/elephants-dream.jpg",
      "stillSmall": "/stills/elephants-dream-sm.jpg",
      "previewStart": 215,
      "source": "https://archive.org/details/ElephantsDream",
      "license": "CC BY. Blender Foundation and Netherlands Media Art Institute, orange.blender.org",
      "licenseUrl": "http://creativecommons.org/licenses/by/3.0/us/",
      "featured": false,
      "hd": false
  },
  {
      "id": "cosmos-laundromat",
      "title": "Cosmos Laundromat",
      "year": 2015,
      "director": "Mathieu Auvray",
      "genres": [
          "animation",
          "short"
      ],
      "runtime": 731,
      "synopsis": "On a desolate island, a weary sheep named Franck meets a strange salesman who offers him the gift of a lifetime.",
      "video": "https://archive.org/download/CosmosLaundromatFirstCycle/Cosmos%20Laundromat%20-%20First%20Cycle%20%281080p%29.mp4",
      "still": "/stills/cosmos-laundromat.jpg",
      "stillSmall": "/stills/cosmos-laundromat-sm.jpg",
      "previewStart": 241,
      "source": "https://archive.org/details/CosmosLaundromatFirstCycle",
      "license": "CC BY 4.0. Blender Institute, gooseberry.blender.org",
      "licenseUrl": "http://creativecommons.org/licenses/by/4.0/",
      "featured": true,
      "hd": true
  },
  {
      "id": "spring",
      "title": "Spring",
      "year": 2019,
      "director": "Andy Goralczyk",
      "genres": [
          "animation",
          "short"
      ],
      "runtime": 464,
      "synopsis": "A shepherd girl and her dog face ancient spirits to bring the cycle of life, and the spring, back to their mountain.",
      "video": "https://archive.org/download/springopenmovie/springopenmovie.mp4",
      "still": "/stills/spring.jpg",
      "stillSmall": "/stills/spring-sm.jpg",
      "previewStart": 232,
      "source": "https://archive.org/details/springopenmovie",
      "license": "CC BY 4.0. Blender Animation Studio, studio.blender.org",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
      "featured": false,
      "hd": true
  },
  {
      "id": "haxan",
      "title": "Häxan",
      "year": 1922,
      "director": "Benjamin Christensen",
      "genres": [
          "horror",
          "silent"
      ],
      "runtime": 6292,
      "synopsis": "A Swedish and Danish essay on witchcraft told in staged scenes, from medieval demons to the way we explain madness. Strange, grim and ahead of its time.",
      "video": "https://archive.org/download/Haxan_tinted_and_subtitled/Haxan_512kb.mp4",
      "still": "/stills/haxan.jpg",
      "stillSmall": "/stills/haxan-sm.jpg",
      "previewStart": 2202,
      "source": "https://archive.org/details/Haxan_tinted_and_subtitled",
      "license": "Public domain in the US. Released in 1922.",
      "licenseUrl": "http://creativecommons.org/licenses/publicdomain/",
      "featured": false,
      "hd": false
  },
  {
      "id": "hunchback",
      "title": "The Hunchback of Notre Dame",
      "year": 1923,
      "director": "Wallace Worsley",
      "genres": [
          "horror",
          "silent",
          "drama"
      ],
      "runtime": 6043,
      "synopsis": "Lon Chaney plays Quasimodo, the bell ringer of Notre Dame, who risks everything for the gypsy dancer Esmeralda in medieval Paris.",
      "video": "https://archive.org/download/The_Hunchback_of_Notre_Dame/The_Hunchback_of_Notre_Dame_512kb.mp4",
      "still": "/stills/hunchback.jpg",
      "stillSmall": "/stills/hunchback-sm.jpg",
      "previewStart": 2115,
      "source": "https://archive.org/details/The_Hunchback_of_Notre_Dame",
      "license": "Public domain in the US. Released in 1923.",
      "licenseUrl": "http://creativecommons.org/licenses/publicdomain/",
      "featured": false,
      "hd": false
  },
  {
      "id": "phantom",
      "title": "The Phantom of the Opera",
      "year": 1925,
      "director": "Rupert Julian",
      "genres": [
          "horror",
          "silent"
      ],
      "runtime": 6388,
      "synopsis": "A masked genius haunts the Paris Opera and will do anything to make the young singer Christine his star. Lon Chaney built his own makeup.",
      "video": "https://archive.org/download/ThePhantomoftheOpera/Phantom_of_the_Opera_512kb.mp4",
      "still": "/stills/phantom.jpg",
      "stillSmall": "/stills/phantom-sm.jpg",
      "previewStart": 1597,
      "source": "https://archive.org/details/ThePhantomoftheOpera",
      "license": "Public domain in the US. Released in 1925.",
      "licenseUrl": "http://creativecommons.org/licenses/publicdomain/",
      "featured": false,
      "hd": false
  },
  {
      "id": "golem",
      "title": "The Golem: How He Came into the World",
      "year": 1920,
      "director": "Paul Wegener and Carl Boese",
      "genres": [
          "horror",
          "silent"
      ],
      "runtime": 6083,
      "synopsis": "In sixteenth century Prague a rabbi shapes a giant out of clay to protect his people, then loses control of it.",
      "video": "https://archive.org/download/TheGolem_893/TheGolem_512kb.mp4",
      "still": "/stills/golem.jpg",
      "stillSmall": "/stills/golem-sm.jpg",
      "previewStart": 2129,
      "source": "https://archive.org/details/TheGolem_893",
      "license": "Public domain in the US. Released in 1920.",
      "licenseUrl": "http://creativecommons.org/licenses/publicdomain/",
      "featured": false,
      "hd": false
  },
  {
      "id": "lost-world",
      "title": "The Lost World",
      "year": 1925,
      "director": "Harry O. Hoyt",
      "genres": [
          "scifi",
          "silent"
      ],
      "runtime": 4085,
      "synopsis": "A stubborn professor leads an expedition to a South American plateau where dinosaurs still live. Stop motion creatures that inspired King Kong.",
      "video": "https://archive.org/download/lost_world/lost_world.mp4",
      "still": "/stills/lost-world.jpg",
      "stillSmall": "/stills/lost-world-sm.jpg",
      "previewStart": 2246,
      "source": "https://archive.org/details/lost_world",
      "license": "Public domain in the US. Released in 1925.",
      "licenseUrl": "http://creativecommons.org/licenses/publicdomain/",
      "featured": false,
      "hd": false
  },
  {
      "id": "20000-leagues",
      "title": "20,000 Leagues Under the Sea",
      "year": 1916,
      "director": "Stuart Paton",
      "genres": [
          "scifi",
          "silent"
      ],
      "runtime": 5922,
      "synopsis": "Captain Nemo and his submarine Nautilus take a party of castaways through the deep in the first feature film of Jules Verne's novel, shot partly underwater.",
      "video": "https://archive.org/download/20000LeaguesUndertheSea/20000_Leagues_Under_the_Sea_512kb.mp4",
      "still": "/stills/20000-leagues.jpg",
      "stillSmall": "/stills/20000-leagues-sm.jpg",
      "previewStart": 2072,
      "source": "https://archive.org/details/20000LeaguesUndertheSea",
      "license": "Public domain in the US. Released in 1916.",
      "licenseUrl": "http://creativecommons.org/licenses/publicdomain/",
      "featured": false,
      "hd": false
  },
  {
      "id": "potemkin",
      "title": "Battleship Potemkin",
      "year": 1925,
      "director": "Sergei Eisenstein",
      "genres": [
          "silent",
          "drama"
      ],
      "runtime": 4381,
      "synopsis": "Sailors revolt against rotten food and brutal officers on a Russian warship, and the uprising spreads to Odessa. Home of the famous Odessa steps sequence.",
      "video": "https://archive.org/download/BattleshipPotemkin/Battleship_Potemkin_512kb.mp4",
      "still": "/stills/potemkin.jpg",
      "stillSmall": "/stills/potemkin-sm.jpg",
      "previewStart": 2409,
      "source": "https://archive.org/details/BattleshipPotemkin",
      "license": "Public domain in the US. Released in 1925.",
      "licenseUrl": "http://creativecommons.org/licenses/publicdomain/",
      "featured": false,
      "hd": false
  },
  {
      "id": "cat-and-the-canary",
      "title": "The Cat and the Canary",
      "year": 1927,
      "director": "Paul Leni",
      "genres": [
          "horror",
          "comedy",
          "silent"
      ],
      "runtime": 5039,
      "synopsis": "Relatives gather in a creepy mansion at midnight for the reading of a rich man's will. Then the lights go out. The original old dark house movie.",
      "video": "https://archive.org/download/The_Cat_and_the_Canary/The_Cat_and_the_Canary.mp4",
      "still": "/stills/cat-and-the-canary.jpg",
      "stillSmall": "/stills/cat-and-the-canary-sm.jpg",
      "previewStart": 1259,
      "source": "https://archive.org/details/The_Cat_and_the_Canary",
      "license": "Public domain in the US. Released in 1927.",
      "licenseUrl": "http://creativecommons.org/licenses/publicdomain/",
      "featured": false,
      "hd": false
  },
  {
      "id": "the-pawnshop",
      "title": "The Pawnshop",
      "year": 1916,
      "director": "Charlie Chaplin",
      "genres": [
          "comedy",
          "silent",
          "short"
      ],
      "runtime": 1221,
      "synopsis": "Charlie works behind the counter of a pawnshop and turns a customer's alarm clock into a pile of springs. Pure slapstick.",
      "video": "https://archive.org/download/CC_1916_10_02_ThePawnshop/CC_1916_10_02_ThePawnshop_512kb.mp4",
      "still": "/stills/the-pawnshop.jpg",
      "stillSmall": "/stills/the-pawnshop-sm.jpg",
      "previewStart": 549,
      "source": "https://archive.org/details/CC_1916_10_02_ThePawnshop",
      "license": "Public domain in the US. Released in 1916.",
      "licenseUrl": "http://creativecommons.org/licenses/publicdomain/",
      "featured": false,
      "hd": false
  },
  {
      "id": "the-count",
      "title": "The Count",
      "year": 1916,
      "director": "Charlie Chaplin",
      "genres": [
          "comedy",
          "silent",
          "short"
      ],
      "runtime": 1210,
      "synopsis": "A tailor's assistant crashes a society party posing as a count, and has to get through dinner without being found out.",
      "video": "https://archive.org/download/CC_1916_09_04_TheCount/CC_1916_09_04_TheCount_512kb.mp4",
      "still": "/stills/the-count.jpg",
      "stillSmall": "/stills/the-count-sm.jpg",
      "previewStart": 544,
      "source": "https://archive.org/details/CC_1916_09_04_TheCount",
      "license": "Public domain in the US. Released in 1916.",
      "licenseUrl": "http://creativecommons.org/licenses/publicdomain/",
      "featured": false,
      "hd": false
  },
  {
      "id": "caminandes-llama-drama",
      "title": "Caminandes 1: Llama Drama",
      "year": 2013,
      "director": "Pablo Vazquez",
      "genres": [
          "animation",
          "short"
      ],
      "runtime": 90,
      "synopsis": "Koro the llama just wants to cross the road and eat the greens on the other side. A fence and a lot of bad luck stand in his way.",
      "video": "https://archive.org/download/Caminandes1LlamaDrama/01_llama_drama_1080p.mp4",
      "still": "/stills/caminandes-llama-drama.jpg",
      "stillSmall": "/stills/caminandes-llama-drama-sm.jpg",
      "previewStart": 13,
      "source": "https://archive.org/details/Caminandes1LlamaDrama",
      "license": "CC BY 3.0. Blender Foundation, caminandes.com",
      "licenseUrl": "http://creativecommons.org/licenses/by/3.0/",
      "featured": false,
      "hd": true
  },
  {
      "id": "caminandes-gran-dillama",
      "title": "Caminandes 2: Gran Dillama",
      "year": 2013,
      "director": "Pablo Vazquez",
      "genres": [
          "animation",
          "short"
      ],
      "runtime": 146,
      "synopsis": "Koro is after a tasty thornbush behind an electric fence, and a very annoying penguin is not helping.",
      "video": "https://archive.org/download/Caminandes2GranDillama/02_gran_dillama_1080p.mp4",
      "still": "/stills/caminandes-gran-dillama.jpg",
      "stillSmall": "/stills/caminandes-gran-dillama-sm.jpg",
      "previewStart": 51,
      "source": "https://archive.org/details/Caminandes2GranDillama",
      "license": "CC BY 3.0. Blender Foundation, caminandes.com",
      "licenseUrl": "http://creativecommons.org/licenses/by/3.0/",
      "featured": false,
      "hd": true
  },
  {
      "id": "caminandes-llamigos",
      "title": "Caminandes 3: Llamigos",
      "year": 2016,
      "director": "Pablo Vazquez",
      "genres": [
          "animation",
          "short"
      ],
      "runtime": 150,
      "synopsis": "Koro and Oti the penguin are stuck in a snowy valley with nothing to eat. A crazy plan is their best chance at lunch.",
      "video": "https://archive.org/download/CaminandesLlamigos/Caminandes_%20Llamigos-1080p.mp4",
      "still": "/stills/caminandes-llamigos.jpg",
      "stillSmall": "/stills/caminandes-llamigos-sm.jpg",
      "previewStart": 52,
      "source": "https://archive.org/details/CaminandesLlamigos",
      "license": "CC BY 3.0. Blender Foundation, caminandes.com",
      "licenseUrl": "http://creativecommons.org/licenses/by/3.0/",
      "featured": false,
      "hd": true
  },
  {
      "id": "sita-sings-the-blues",
      "title": "Sita Sings the Blues",
      "year": 2008,
      "director": "Nina Paley",
      "genres": [
          "animation"
      ],
      "runtime": 4891,
      "synopsis": "An ancient Indian epic and a modern breakup, told side by side with jazz era songs and four different animation styles. Made by one person.",
      "video": "https://archive.org/download/Sita_Sings_the_Blues/Sita_Sings_the_Blues.mp4",
      "still": "/stills/sita-sings-the-blues.jpg",
      "stillSmall": "/stills/sita-sings-the-blues-sm.jpg",
      "previewStart": 1711,
      "source": "https://archive.org/details/Sita_Sings_the_Blues",
      "license": "CC0 public domain dedication by Nina Paley.",
      "licenseUrl": "http://creativecommons.org/publicdomain/zero/1.0/",
      "featured": false,
      "hd": false
  },
  {
      "id": "meet-john-doe",
      "title": "Meet John Doe",
      "year": 1941,
      "director": "Frank Capra",
      "genres": [
          "comedy",
          "drama"
      ],
      "runtime": 7371,
      "synopsis": "A fake letter to the editor turns a drifter into a national hero, and the people pulling his strings into something worse. Gary Cooper and Barbara Stanwyck.",
      "video": "https://archive.org/download/meet_john_doe/meet_john_doe.mp4",
      "still": "/stills/meet-john-doe.jpg",
      "stillSmall": "/stills/meet-john-doe-sm.jpg",
      "previewStart": 3685,
      "source": "https://archive.org/details/meet_john_doe",
      "license": "Public domain in the US. The copyright was not renewed (1969).",
      "licenseUrl": "http://creativecommons.org/licenses/publicdomain/",
      "featured": false,
      "hd": false
  },
  {
      "id": "suddenly",
      "title": "Suddenly",
      "year": 1954,
      "director": "Lewis Allen",
      "genres": [
          "noir"
      ],
      "runtime": 4533,
      "synopsis": "Three killers take a family hostage in a quiet California town to wait for the president's train. Frank Sinatra plays the lead gunman.",
      "video": "https://archive.org/download/suddenly/suddenly.mp4",
      "still": "/stills/suddenly.jpg",
      "stillSmall": "/stills/suddenly-sm.jpg",
      "previewStart": 2810,
      "source": "https://archive.org/details/suddenly",
      "license": "Public domain in the US. The copyright was not renewed.",
      "licenseUrl": "http://creativecommons.org/licenses/publicdomain/",
      "featured": false,
      "hd": false
  },
  {
      "id": "my-favorite-brunette",
      "title": "My Favorite Brunette",
      "year": 1947,
      "director": "Elliott Nugent",
      "genres": [
          "comedy",
          "noir"
      ],
      "runtime": 5212,
      "synopsis": "A baby photographer gets mistaken for a private eye and dragged into a murder plot. Bob Hope, Dorothy Lamour, Peter Lorre and Lon Chaney Jr.",
      "video": "https://archive.org/download/my_favorite_brunette/my_favorite_brunette.mp4",
      "still": "/stills/my-favorite-brunette.jpg",
      "stillSmall": "/stills/my-favorite-brunette-sm.jpg",
      "previewStart": 3909,
      "source": "https://archive.org/details/my_favorite_brunette",
      "license": "Public domain in the US. The copyright was not renewed (1975).",
      "licenseUrl": "http://creativecommons.org/licenses/publicdomain/",
      "featured": false,
      "hd": false
  },
  {
      "id": "flying-deuces",
      "title": "The Flying Deuces",
      "year": 1939,
      "director": "A. Edward Sutherland",
      "genres": [
          "comedy"
      ],
      "runtime": 4077,
      "synopsis": "Laurel and Hardy join the French Foreign Legion to forget a heartbreak and get into one mess after another.",
      "video": "https://archive.org/download/TheFlyingDeuces/The_Flying_Deuces.mp4",
      "still": "/stills/flying-deuces.jpg",
      "stillSmall": "/stills/flying-deuces-sm.jpg",
      "previewStart": 1019,
      "source": "https://archive.org/details/TheFlyingDeuces",
      "license": "Public domain in the US. One of two Laurel and Hardy features whose copyright lapsed.",
      "licenseUrl": "http://creativecommons.org/licenses/publicdomain/",
      "featured": false,
      "hd": false
  },
  {
      "id": "sherlock-secret-weapon",
      "title": "Sherlock Holmes and the Secret Weapon",
      "year": 1943,
      "director": "Roy William Neill",
      "genres": [
          "noir"
      ],
      "runtime": 4071,
      "synopsis": "Holmes and Watson race Moriarty to protect a Swiss inventor and his bombsight in wartime London. Basil Rathbone and Nigel Bruce.",
      "video": "https://archive.org/download/secret_weapon/sherlock_holmes_and_the_secret_weapon.mp4",
      "still": "/stills/sherlock-secret-weapon.jpg",
      "stillSmall": "/stills/sherlock-secret-weapon-sm.jpg",
      "previewStart": 1547,
      "source": "https://archive.org/details/secret_weapon",
      "license": "Public domain in the US. One of four films in the series whose copyright lapsed.",
      "licenseUrl": "http://creativecommons.org/licenses/publicdomain/",
      "featured": false,
      "hd": false
  },
  {
      "id": "little-princess",
      "title": "The Little Princess",
      "year": 1939,
      "director": "Walter Lang",
      "genres": [
          "drama"
      ],
      "runtime": 5566,
      "synopsis": "Shirley Temple plays a girl at a London boarding school who loses everything when her father is reported dead in war. In Technicolor.",
      "video": "https://archive.org/download/little_princess/little_princess.mp4",
      "still": "/stills/little-princess.jpg",
      "stillSmall": "/stills/little-princess-sm.jpg",
      "previewStart": 1391,
      "source": "https://archive.org/details/little_princess",
      "license": "Public domain in the US. The copyright was not renewed (1968).",
      "licenseUrl": "http://creativecommons.org/licenses/publicdomain/",
      "featured": false,
      "hd": false
  },
  {
      "id": "dressed-to-kill",
      "title": "Dressed to Kill",
      "year": 1946,
      "director": "Roy William Neill",
      "genres": [
          "noir"
      ],
      "runtime": 4290,
      "synopsis": "Holmes follows a trail of music boxes to a hidden stash of stolen plates. The last Basil Rathbone Sherlock Holmes film.",
      "video": "https://archive.org/download/dressed_to_kill/dressed_to_kill.mp4",
      "still": "/stills/dressed-to-kill.jpg",
      "stillSmall": "/stills/dressed-to-kill-sm.jpg",
      "previewStart": 1630,
      "source": "https://archive.org/details/dressed_to_kill",
      "license": "Public domain in the US. One of four films in the series whose copyright lapsed.",
      "licenseUrl": "http://creativecommons.org/licenses/publicdomain/",
      "featured": false,
      "hd": false
  },
  {
      "id": "superman-1941",
      "title": "Superman",
      "year": 1941,
      "director": "Dave Fleischer",
      "genres": [
          "animation",
          "short"
      ],
      "runtime": 620,
      "synopsis": "The first Superman cartoon. Lois Lane chases a mad scientist's ransom plot, and the Man of Steel shows up to stop it.",
      "video": "https://archive.org/download/superman_1941/superman_1941_512kb.mp4",
      "still": "/stills/superman-1941.jpg",
      "stillSmall": "/stills/superman-1941-sm.jpg",
      "previewStart": 465,
      "source": "https://archive.org/details/superman_1941",
      "license": "Public domain in the US. The copyright was not renewed.",
      "licenseUrl": "http://creativecommons.org/licenses/publicdomain/",
      "featured": false,
      "hd": false
  },
  {
      "id": "mechanical-monsters",
      "title": "Superman: The Mechanical Monsters",
      "year": 1941,
      "director": "Dave Fleischer",
      "genres": [
          "animation",
          "short"
      ],
      "runtime": 614,
      "synopsis": "A gang of giant flying robots robs banks across the city. Only Superman can stop them. Often called the best of the Fleischer cartoons.",
      "video": "https://archive.org/download/superman_the_mechanical_monsters/superman_the_mechanical_monsters_512kb.mp4",
      "still": "/stills/mechanical-monsters.jpg",
      "stillSmall": "/stills/mechanical-monsters-sm.jpg",
      "previewStart": 73,
      "source": "https://archive.org/details/superman_the_mechanical_monsters",
      "license": "Public domain in the US, according to Wikipedia: the copyright was not renewed. Not tagged with a licence on archive.org, and we have not checked the renewal records ourselves. Superman remains a DC trademark.",
      "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/",
      "featured": false,
      "hd": false
  },
  {
      "id": "hero",
      "title": "Hero",
      "year": 2018,
      "director": "Daniel Martinez Lara",
      "genres": [
          "animation",
          "short"
      ],
      "runtime": 236,
      "synopsis": "A young hero in a hand drawn city trains hard to become a superhero, and learns what the job really asks of him.",
      "video": "https://archive.org/download/hero_20260106/hero.mp4",
      "still": "/stills/hero.jpg",
      "stillSmall": "/stills/hero-sm.jpg",
      "previewStart": 59,
      "source": "https://archive.org/details/hero_20260106",
      "license": "CC BY 4.0. Blender Studio, studio.blender.org",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
      "featured": false,
      "hd": true
  },
  {
      "id": "wing-it",
      "title": "Wing It!",
      "year": 2023,
      "director": "Rik Schutte",
      "genres": [
          "animation",
          "short"
      ],
      "runtime": 237,
      "synopsis": "A cat and a dog pilot a patched together rocket ship on a mission that quickly goes wrong.",
      "video": "https://archive.org/download/wing_it/wing_it.mp4",
      "still": "/stills/wing-it.jpg",
      "stillSmall": "/stills/wing-it-sm.jpg",
      "previewStart": 118,
      "source": "https://archive.org/details/wing_it",
      "license": "CC BY 4.0. Blender Studio, studio.blender.org",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
      "featured": false,
      "hd": true
  },
  {
      "id": "valkaama",
      "title": "Valkaama",
      "year": 2010,
      "director": "Tim Baumann",
      "genres": [
          "drama"
      ],
      "runtime": 5585,
      "synopsis": "A quiet feature film about a man on a long trip east, made by an independent team and released as an open movie.",
      "video": "https://archive.org/download/valkaama/Valkaama_720p.mp4",
      "still": "/stills/valkaama.jpg",
      "stillSmall": "/stills/valkaama-sm.jpg",
      "previewStart": 3463,
      "source": "https://archive.org/details/valkaama",
      "license": "CC BY-SA 3.0. Tim Baumann and the Valkaama team. The filmmakers' own page states 3.0; the archive.org item is tagged 4.0 by its uploader.",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
      "featured": false,
      "hd": false
  },
  {
      "id": "apollo-11-giant-leap",
      "title": "Apollo 11: One Giant Leap for Mankind",
      "year": 1969,
      "director": "NASA",
      "genres": [
          "documentary"
      ],
      "runtime": 1652,
      "synopsis": "The first landing on the Moon told through original NASA film, from launch to splashdown.",
      "video": "https://archive.org/download/gov.archives.arc.7500/gov.archives.arc.7500_512kb.mp4",
      "still": "/stills/apollo-11-giant-leap.jpg",
      "stillSmall": "/stills/apollo-11-giant-leap-sm.jpg",
      "previewStart": 1024,
      "source": "https://archive.org/details/gov.archives.arc.7500",
      "license": "Public domain. Work of the US government, from the US National Archives.",
      "licenseUrl": "http://creativecommons.org/licenses/publicdomain/",
      "featured": false,
      "hd": false
  },
  {
      "id": "eagle-has-landed",
      "title": "The Eagle Has Landed: The Flight of Apollo 11",
      "year": 1969,
      "director": "NASA",
      "genres": [
          "documentary"
      ],
      "runtime": 1705,
      "synopsis": "NASA's official film of the Apollo 11 mission, with the crew, the Moon walk and the trip home.",
      "video": "https://archive.org/download/gov.archives.arc.45017/gov.archives.arc.45017_512kb.mp4",
      "still": "/stills/eagle-has-landed.jpg",
      "stillSmall": "/stills/eagle-has-landed-sm.jpg",
      "previewStart": 426,
      "source": "https://archive.org/details/gov.archives.arc.45017",
      "license": "CC0 1.0. Work of the US government, from the US National Archives.",
      "licenseUrl": "http://creativecommons.org/publicdomain/zero/1.0/",
      "featured": false,
      "hd": false
  },
  {
      "id": "nanook",
      "title": "Nanook of the North",
      "year": 1922,
      "director": "Robert J. Flaherty",
      "genres": [
          "documentary",
          "silent"
      ],
      "runtime": 4677,
      "synopsis": "A year in the life of an Inuit family in the Canadian Arctic. One of the first feature length documentaries.",
      "video": "https://archive.org/download/nanookOfTheNorth1922/NanookOfTheNorth1922.mp4",
      "still": "/stills/nanook.jpg",
      "stillSmall": "/stills/nanook-sm.jpg",
      "previewStart": 1169,
      "source": "https://archive.org/details/nanookOfTheNorth1922",
      "license": "Public domain in the US: published in 1922, so its copyright has expired by age. Not tagged with a licence on archive.org. Status may differ outside the US.",
      "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/",
      "featured": false,
      "hd": false
  },
  {
      "id": "man-with-a-movie-camera",
      "title": "Man with a Movie Camera",
      "year": 1929,
      "director": "Dziga Vertov",
      "genres": [
          "documentary",
          "silent"
      ],
      "runtime": 4008,
      "synopsis": "A day in the life of a Soviet city told with no story and no actors, only fast cutting and a camera that sees everything.",
      "video": "https://archive.org/download/ChelovekskinoapparatomManWithAMovieCamera/Chelovek_s_kino-apparatom_512kb.mp4",
      "still": "/stills/man-with-a-movie-camera.jpg",
      "stillSmall": "/stills/man-with-a-movie-camera-sm.jpg",
      "previewStart": 2004,
      "source": "https://archive.org/details/ChelovekskinoapparatomManWithAMovieCamera",
      "license": "Public domain in the US. Released in 1929.",
      "licenseUrl": "http://creativecommons.org/licenses/publicdomain/",
      "featured": false,
      "hd": false
  },
];

export interface RowDef {
  id: string;
  title: string;
  genre: Genre;
}

export const rows: RowDef[] = [
  { id: 'horror', title: 'Horror Classics', genre: 'horror' },
  { id: 'noir', title: 'Noir and Thrillers', genre: 'noir' },
  { id: 'comedy', title: 'Comedy', genre: 'comedy' },
  { id: 'scifi', title: 'Sci-fi', genre: 'scifi' },
  { id: 'silent', title: 'The Silent Era', genre: 'silent' },
  { id: 'drama', title: 'Drama', genre: 'drama' },
  { id: 'documentary', title: 'Documentaries', genre: 'documentary' },
  { id: 'animation', title: 'Animated Shorts', genre: 'animation' },
];

const byId = new Map(films.map((f) => [f.id, f]));

export function getFilm(id: string | undefined): Film | undefined {
  return id ? byId.get(id) : undefined;
}

export function filmsFor(genre: Genre): Film[] {
  return films.filter((f) => f.genres.includes(genre));
}

const FEATURED_ORDER = ['charade', 'sintel', 'cosmos-laundromat', 'night-of-the-living-dead'];

/** Films for the rotating hero, in a set order (colour HD first). */
export const featuredFilms = films
  .filter((f) => f.featured)
  .sort((a, b) => FEATURED_ORDER.indexOf(a.id) - FEATURED_ORDER.indexOf(b.id));
