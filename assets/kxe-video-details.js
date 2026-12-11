/* ==========================================================================
   KRISHNA X EDITZ — PER-VIDEO FULL EDIT BREAKDOWN
   The cards keep the short one-line description. The theater view reads the
   long English breakdown from here, so every video has its own detail:
   footage used, what was edited, the look, the audio and the delivery.
   ========================================================================== */
(function () {
  'use strict';

  var DETAILS = {
    'work_sorexa_india': {
      footage: 'Client-supplied India campaign footage: founder to-camera takes, office and desktop B-roll, product UI screen recordings and the Sorexa Technologies logo animation pack, all shot vertical 4K.',
      work: [
        'Cut the founder to-camera takes into a clean 22-second story: brand card, problem, product, call to action.',
        'Rebuilt the opening logo animation and added the country-flag strip for the India market.',
        'Animated the POS and CRM UI screens with 3D device mockups and soft screen glow.',
        'Matched every cut to the music transients and kept each shot on screen for a readable length.',
        'Added animated lower-third text for the product name and the closing website URL.'
      ],
      look: 'Bright corporate grade in DaVinci Resolve: clean white balance, warm skin tones, controlled highlight roll-off and a light orange brand accent on the graphics.',
      audio: 'Licensed corporate track, dialogue cleaned with de-noise and EQ, light riser before the logo sting and final mix at -14 LUFS for social platforms.',
      tech: 'Premiere Pro 2026, After Effects 2026, DaVinci Resolve Studio, 4K 60FPS vertical export with H.264 web master.'
    },
    'work_sorexa_malaysia': {
      footage: 'Sorexa Malaysia campaign footage: founder interview angles, office walk-through, laptop and phone screen captures, and the official Sorexa logo assets.',
      work: [
        'Structured the edit as brand promise, product demo, proof and call to action in 21 seconds.',
        'Tracked and replaced the phone and laptop screens with sharp UI recordings.',
        'Added motion-graphic callouts for POS billing, CRM and inventory modules.',
        'Used hard cuts on the beat with a short flash frame at each product switch.',
        'Closed on the animated logo and the official website card.'
      ],
      look: 'Neutral daylight grade with a slightly cool background and warm subject skin; the Malaysia flag colours were protected so they stay accurate.',
      audio: 'Corporate underscore, dialogue levelled with a compressor and de-esser, UI click foley on each screen change, -14 LUFS master.',
      tech: 'Premiere Pro 2026, After Effects, DaVinci Resolve, H.264 1080x1920 master.'
    },
    'work_sorexa_south_africa': {
      footage: 'Sorexa South Africa enterprise footage: office environment, team shots, screen recordings of the CRM dashboard and the brand motion pack.',
      work: [
        'Built a slower enterprise tone with longer holds and calm transitions.',
        'Animated dashboard widgets and KPI counters inside 3D screen frames.',
        'Added a map-style graphic to show the global delivery network.',
        'Balanced talking-head time with product proof so the ad stays under 30 seconds.',
        'Ended with the logo build and a clean contact card.'
      ],
      look: 'Cool corporate grade with teal shadows and neutral skin; highlights kept soft so the UI stays readable.',
      audio: 'Ambient corporate bed, dialogue cleaned, subtle whoosh on each transition, broadcast-safe loudness.',
      tech: 'Premiere Pro, After Effects, DaVinci Resolve, vertical 4K master plus a 16:9 cutdown.'
    },
    'work_sorexa_nigeria': {
      footage: 'Sorexa Nigeria campaign footage: founder message, fintech and POS screen recordings, office B-roll and the brand logo animation.',
      work: [
        'Opened with the strongest founder line to hold attention in the first two seconds.',
        'Cut UI recordings into short punchy beats with motion-tracked highlights.',
        'Added animated price and billing figures to show the fintech use case.',
        'Used speed ramps on the office B-roll to keep energy high.',
        'Finished on the logo sting and website card.'
      ],
      look: 'Warm contrast grade with rich skin tones, clean whites and a soft vignette to keep focus on the speaker.',
      audio: 'Afro-corporate style bed, dialogue cleaned, UI tick foley, riser into the logo, -14 LUFS.',
      tech: 'Premiere Pro 2026, After Effects, DaVinci Resolve, 9:16 60FPS master.'
    },
    'work_grind_viral': {
      footage: 'Creator-supplied vertical clips: fashion and dance shots, mirror takes and outdoor B-roll, all phone footage in 4K.',
      work: [
        'Mapped the track waveform and cut every clip change on a kick or snare.',
        'Added optical-flow slow motion on the hero poses and hard speed ramps between them.',
        'Directional motion blur and whip-pan transitions to hide the clip joins.',
        'Beat-synced zoom punches and flash frames on the drops.',
        'Kept a clean textless look so the reel works on every platform.'
      ],
      look: 'Soft aesthetic grade: lifted blacks, warm highlights, subtle grain and a light halation on the skin.',
      audio: 'Original trending track with the low end tightened, vocal kept forward and a short sub-drop before the last cut.',
      tech: 'Premiere Pro, After Effects, optical flow retiming, 1080x1920 60FPS export.'
    },
    'work_khamoshiyan': {
      footage: 'Vertical performance and lifestyle clips supplied by the creator, plus slow-motion inserts for the emotional beats.',
      work: [
        'Built a fast beat-sync edit with a cut on almost every beat of the song.',
        'Velocity ramps from 300% to 40% to create the whip effect between shots.',
        'Added light leak overlays and RGB split flashes on the transitions.',
        'Matched lip and gesture moments to the vocal lines.',
        'Closed with a slower hold to let the last line land.'
      ],
      look: 'Warm cinematic grade with crushed shadows, golden highlights and a soft film bloom.',
      audio: 'Song mixed with a light EQ lift, added whoosh and impact layers, vocal kept clean.',
      tech: 'Premiere Pro, After Effects, time remapping, 4K vertical master.'
    },
    'work_long_sample': {
      footage: 'Sample long-form footage: interview A-roll, screen capture, product B-roll and stock support shots.',
      work: [
        'Cut a 45-second pacing sample that shows the long-video structure: hook, context, proof, close.',
        'Placed a B-roll insert every 4 to 6 seconds to hold retention.',
        'Added punch-in reframes on the interview to break the static frame.',
        'Used J and L cuts so the audio leads the picture smoothly.',
        'Built simple lower-thirds and a chapter card for the demo.'
      ],
      look: 'Clean neutral grade, matched across mixed camera sources, with light skin softening.',
      audio: 'Dialogue cleaned and levelled, music ducked under speech, room tone filled at the cuts.',
      tech: 'Premiere Pro, Audition for audio repair, DaVinci Resolve for matching, 1080p master.'
    },
    'work_friends_chaos': {
      footage: 'Handheld phone clips of friends, travel moments and candid reactions, shot in mixed lighting.',
      work: [
        'Selected only the funniest and most relatable moments and trimmed each to the punchline.',
        'Cut on the beat with comedic timing pauses before each reaction.',
        'Added zoom punches, shake and freeze frames for emphasis.',
        'Colour-matched clips shot in different light so the reel feels like one piece.',
        'Kept captions short and readable on mobile.'
      ],
      look: 'Bright, punchy lifestyle grade with clean skin tones and a light warm tint.',
      audio: 'Natural sound kept under the track, laughter lifted, music ducked on dialogue.',
      tech: 'Premiere Pro, After Effects, 9:16 1080p export.'
    },
    'work_friends_brotherhood': {
      footage: 'Squad clips: group walks, night street shots and slow-motion poses from a phone and a mirrorless camera.',
      work: [
        'Built a hype edit with negative flash transitions between each shot.',
        'Speed-ramped the walk cycles and synced the impacts to the bass drops.',
        'Added subtle camera shake and zoom blur on the beat.',
        'Used typography only on the opening and closing frames.',
        'Balanced group shots and solo shots so everyone appears.'
      ],
      look: 'Dark contrast grade with warm street lights, cool shadows and light grain.',
      audio: 'Bass-heavy track, impact hits on each transition, ambient street sound kept low.',
      tech: 'Premiere Pro, After Effects, optical flow, vertical 4K master.'
    },
    'work_gangster_mafia': {
      footage: 'Cinematic dialogue clips: low-key interior shots, silhouette walk-ins and close-ups with practical light.',
      work: [
        'Let the dialogue breathe with longer holds, then cut hard on the last word.',
        'Added a slow push-in on each close-up using a subtle scale keyframe.',
        'Placed stylised title cards between dialogue blocks.',
        'Used film grain and gate weave for an analog feel.',
        'Ended on a dark hold with a low bass tail.'
      ],
      look: 'Neo-noir grade: deep blacks, amber practicals, desaturated midtones and a soft highlight bloom.',
      audio: 'Dialogue cleaned and compressed, low drone bed, single impact on the title card.',
      tech: 'DaVinci Resolve, Premiere Pro, film grain plugin, 1080p master.'
    },
    'work_gangster_attitude': {
      footage: 'Attitude walk and pose clips, night street lights and slow-motion hero shots.',
      work: [
        'Cut a slow, confident rhythm with a hard impact every four beats.',
        'Used a 40% speed ramp on the walk and a snap back to real time on the turn.',
        'Added bold typography overlays on the punch lines.',
        'Matched the shutter-style flash to the camera clicks in the audio.',
        'Held the last frame with a slow zoom out.'
      ],
      look: 'Dark cinematic grade with cool shadows, warm rim light and fine grain.',
      audio: 'Drill-style bed, camera shutter foley, sub-bass impact on each cut, dialogue-free mix.',
      tech: 'Premiere Pro, After Effects, DaVinci Resolve, 4K vertical master.'
    },
    'work_gang_badmashi_flex': {
      footage: 'Night street squad footage: group walk, car shots, flex poses and neon reflections.',
      work: [
        'Opened on the strongest attitude line (Jis din hamse bhidoge) to hook instantly.',
        'Cut group shots on every bass hit and added strobe frames on the drops.',
        'Speed-ramped the walk and added a slow-motion flex beat.',
        'Used dark vignette and edge blur to push focus to the group.',
        'Closed on the squad wide shot with the title.'
      ],
      look: 'High-contrast night grade, crushed blacks, orange street lights and cool neon accents.',
      audio: 'Heavy bass track, impact layers, crowd ambience kept low, loud but clean master.',
      tech: 'Premiere Pro, After Effects, 9:16 4K master.'
    },
    'work_badmashi_vol2': {
      footage: 'Hard gang attitude clips: night street walk, close-up stares, group flex shots and slow-motion poses.',
      work: [
        'Cut a harder, faster version than Vol. 1 with a hit on every kick.',
        'Added sharp cut-to-beat cuts, flash frames and a black frame stutter on the drops.',
        'Speed-ramped the walk and the head turn for impact.',
        'Placed bold badmashi typography on the hook lines with a shake animation.',
        'Finished on a freeze frame with a bass tail.'
      ],
      look: 'Very dark contrast grade with warm street lights, cool shadows and heavy grain for a raw film look.',
      audio: 'Hard bass bed, layered impacts, gun-cock style foley on the transitions, tight low end.',
      tech: 'Premiere Pro 2026, After Effects, DaVinci Resolve, 1080x1920 60FPS master.'
    },
    'work_thar_mohabbatein': {
      footage: 'Night 4x4 Thar footage: headlight beams, dust trails, interior dash shots and poetic pose clips.',
      work: [
        'Built a moody romantic edit around the Urdu poetry lines.',
        'Animated the Urdu typography (محبتیں فراز) with a soft reveal on each verse.',
        'Used slow motion on the headlight and dust shots for atmosphere.',
        'Cut the vehicle B-roll on the melody instead of the beat.',
        'Closed on the wide night shot with the title fading in.'
      ],
      look: 'Midnight grade with cool blue shadows, warm headlight glow and a soft film halation.',
      audio: 'Poetic track, engine and gravel foley, light reverb on the voice, gentle master.',
      tech: 'Premiere Pro, After Effects for typography, DaVinci Resolve, 4K vertical master.'
    },
    'work_unamerican_girls': {
      footage: 'Fashion and dance clips of the artist, studio and outdoor shots, mixed phone and camera sources.',
      work: [
        'Cut on the groove with clean match cuts between poses.',
        'Used smooth velocity ramps instead of hard speed changes for an elegant feel.',
        'Matched wardrobe colours shot to shot for visual continuity.',
        'Added minimal typography on the opening and the last frame only.',
        'Kept the edit clean with no flashy transitions.'
      ],
      look: 'Ultra-clean modern grade: neutral white balance, soft skin, gentle contrast and no heavy grain.',
      audio: 'Upbeat pop track, light vocal riding, clean top end, -14 LUFS.',
      tech: 'Premiere Pro, DaVinci Resolve, 1080x1080 and 9:16 exports.'
    },
    'work_ganesh': {
      footage: 'Ganesh Chaturthi celebration footage: idol decoration, aarti moments, crowd energy and dhol performances.',
      work: [
        'Cut the celebration into a high-energy festival reel with dhol-driven pacing.',
        'Used flash transitions on the drum hits and crowd cheers.',
        'Added slow motion on the aarti and decoration close-ups.',
        'Balanced wide crowd shots with intimate detail shots.',
        'Ended on the idol with a warm glow and blessing line.'
      ],
      look: 'Festive grade: saturated marigold and red, warm highlights, clean skin and a soft glow around lights.',
      audio: 'Live dhol and chant ambience cleaned, layered with a devotional bed, dynamic but controlled master.',
      tech: 'Premiere Pro, Audition, DaVinci Resolve, 1080p master.'
    },
    'work_ranjhana': {
      footage: 'Cinematic outdoor clips: golden-hour fields, costume shots and slow-motion emotional moments.',
      work: [
        'Built a melodic edit that follows the song structure rather than the beat.',
        'Used buttery 60FPS slow motion on the key emotional shots.',
        'Matched cuts to the vocal phrases and the flute lines.',
        'Added a soft focus pull feel with gradual blur on the dreamy sections.',
        'Closed with a wide golden-hour frame.'
      ],
      look: 'Hollywood teal-and-orange grade with warm skin, golden highlights and a soft film curve.',
      audio: 'Song kept clean, light reverb on the instrumental, soft wind ambience under the wide shots.',
      tech: 'DaVinci Resolve, Premiere Pro, 4K 60FPS master.'
    },
    'work_sahiba': {
      footage: 'Narrative romance clips: close-ups, hand-held emotional moments and outdoor walk shots.',
      work: [
        'Shaped a short narrative arc: meeting, tension, resolution.',
        'Held shots longer than a reel edit so the emotion lands.',
        'Added analog halation and subtle gate weave for a vintage film feel.',
        'Used soft dissolves only where the story changes time.',
        'Ended on a still frame with the title.'
      ],
      look: 'Vintage film grade: warm highlights, milky shadows, low saturation and visible grain.',
      audio: 'Soft instrumental bed, ambience kept natural, gentle dialogue level, warm master.',
      tech: 'DaVinci Resolve, Dehancer film emulation, Premiere Pro, 4K master.'
    },
    'work_tose_naina_pahadan': {
      footage: 'Stage performance footage of a Pahadi folk dance in royal blue attire, captured from multiple angles.',
      work: [
        'Used 60FPS optical-flow slow motion for the graceful dance moves.',
        'Cut the performance to the Tose Naina melody and kept the traditional rhythm.',
        'Matched colour across the stage lights and the audience shots.',
        'Added gentle zoom moves on the key expressions.',
        'Closed on the full group formation.'
      ],
      look: 'Natural stage grade with clean skin, rich blue costume colour and controlled spotlight highlights.',
      audio: 'Original song with stage ambience reduced, vocal lifted, clean stereo master.',
      tech: 'Premiere Pro, optical flow, DaVinci Resolve, 1080p master.'
    },
    'work_vitamin_p_pahadan': {
      footage: 'Pahadi folk dance footage on a Himalayan backdrop stage, plus humour moments from the Vitamin P theme.',
      work: [
        'Built an energetic cultural reel with quick cuts on the folk rhythm.',
        'Used speed ramps on the spins and jumps.',
        'Added mountain and culture text cards between the dance blocks.',
        'Matched the crowd and stage angles for a consistent look.',
        'Ended on the group pose with the location title.'
      ],
      look: 'Bright mountain grade with cool sky, warm skin and saturated costume colours.',
      audio: 'Folk track with live ambience, crowd cheer layered on the drops, clean master.',
      tech: 'Premiere Pro, After Effects, DaVinci Resolve, 1080p master.'
    },
    'work_balmiki_jayanti': {
      footage: 'Night festival documentary footage: shobha yatra procession, ribbon ceremonies, flower showers and crowd reactions.',
      work: [
        'Cut a documentary-style festival story from procession to celebration.',
        'Synced the big moments to the devotional audio peaks.',
        'Added slow motion on the flower shower and the ceremonial ribbon.',
        'Balanced wide crowd shots with close-up emotional faces.',
        'Closed on the idol and a blessing title card.'
      ],
      look: 'Night festival grade: warm light sources, clean skin, lifted shadows so faces stay visible, controlled noise.',
      audio: 'Live devotional sound cleaned, crowd noise tamed, music bed added under the procession.',
      tech: 'Premiere Pro, Audition noise reduction, DaVinci Resolve, 1080p master.'
    },
    'work_nazar_cinematic': {
      footage: 'Landscape and portrait cinematography: mountain frames, water reflections and poetic detail shots.',
      work: [
        'Built a slow, poetic sequence with long holds and gentle transitions.',
        'Used match cuts between similar shapes in the landscape.',
        'Added paper-foley and ambience to support the quiet pace.',
        'Kept the widescreen framing clean with no overlays.',
        'Closed on the hero wide shot.'
      ],
      look: 'Kodak 2383 film print emulation, gentle contrast, natural greens and warm highlights.',
      audio: 'Ambient nature bed, soft piano, paper foley, wide stereo master.',
      tech: 'DaVinci Resolve, Dehancer, Premiere Pro, 4K UHD master.'
    },
    'work_bhimtal': {
      footage: 'Bhimtal lake footage: water reflections, boats, mountain ridges and golden-hour frames.',
      work: [
        'Cut a calm travel film with the lake as the main subject.',
        'Used slow cross dissolves between the water and mountain shots.',
        'Graded each shot so the emerald water stays consistent.',
        'Added ambient sound layers for water and birds.',
        'Closed on a wide lake sunset.'
      ],
      look: 'Emerald-and-gold travel grade with clean water colour and warm sun highlights.',
      audio: 'Nature ambience recorded on location, soft music bed, gentle master.',
      tech: 'DaVinci Resolve, Premiere Pro, 4K master.'
    },
    'work_kalyani': {
      footage: 'Mountain waterfall footage: rushing water, forest detail and rock textures.',
      work: [
        'Built a rhythmic nature edit that cuts on the water pulses.',
        'Used speed ramps on the waterfall drops.',
        'Enhanced the forest green without pushing the skin of the foliage.',
        'Added close-up detail inserts between the wide shots.',
        'Closed on the full waterfall frame.'
      ],
      look: 'Deep forest green grade with clean white water and a slight cool tone.',
      audio: 'Water and forest ambience, light percussion bed, clean stereo master.',
      tech: 'Premiere Pro, DaVinci Resolve, 4K master.'
    },
    'work_shyamlatal': {
      footage: 'Shyamlatal lake and forest footage, morning mist and mountain reflections.',
      work: [
        'Cut a quiet travel piece around the mist and the still water.',
        'Used slow motion on the ripples and birds.',
        'Balanced cool morning tones with warm sun breaks.',
        'Added gentle text cards for the location.',
        'Closed on the reflection wide shot.'
      ],
      look: 'Misty morning grade: cool shadows, soft highlights, natural saturation.',
      audio: 'Ambient birds and water, soft acoustic bed, gentle master.',
      tech: 'Premiere Pro, DaVinci Resolve, 4K master.'
    },
    'work_birthday': {
      footage: 'Birthday celebration clips: cake cutting, decorations, friends reactions and candid moments.',
      work: [
        'Cut a warm celebration reel with the best reactions first.',
        'Synced the cake moment to the music peak.',
        'Added slow motion on the candle blow and the confetti.',
        'Kept the edit short and emotional for sharing.',
        'Closed on a group photo frame with a title.'
      ],
      look: 'Warm celebration grade with clean skin, soft bokeh lights and gentle contrast.',
      audio: 'Happy music bed, live laughter kept under the track, clean master.',
      tech: 'Premiere Pro, DaVinci Resolve, 1080p master.'
    },
    'work_charity': {
      footage: 'Charity event documentary footage: distribution drive, volunteers, beneficiaries and speeches.',
      work: [
        'Built a documentary story with context, action and impact.',
        'Used interview audio under the B-roll to explain the cause.',
        'Added lower-third names and event titles.',
        'Kept the pacing respectful with longer holds.',
        'Closed on a wide event shot with the organisation name.'
      ],
      look: 'Natural documentary grade with accurate skin tones and soft highlight control.',
      audio: 'Interview audio cleaned, ambient crowd reduced, gentle music bed, clear voice mix.',
      tech: 'Premiere Pro, Audition, DaVinci Resolve, 1080p master.'
    },
    'work_company': {
      footage: 'Corporate footage: office interiors, team meetings, product screens and founder shots.',
      work: [
        'Cut a clean corporate profile with a clear structure.',
        'Animated UI screens and service callouts.',
        'Used smooth transitions and steady camera moves only.',
        'Added typography for services and contact details.',
        'Closed on the logo and website card.'
      ],
      look: 'Clean corporate grade with neutral whites, accurate brand colours and soft skin.',
      audio: 'Corporate bed, dialogue cleaned, light whoosh transitions, broadcast loudness.',
      tech: 'Premiere Pro, After Effects, DaVinci Resolve, 1080p master.'
    },
    'work_gym': {
      footage: 'Gym training footage: lifting sets, sweat details, chalk and mirror shots.',
      work: [
        'Cut a motivation edit with a hit on every rep.',
        'Used speed ramps between the lift and the rest.',
        'Added contrast flashes and shake on the heavy lifts.',
        'Kept the text minimal with one strong line.',
        'Closed on a slow-motion pose with a bass drop.'
      ],
      look: 'High-contrast gym grade: cool shadows, warm skin, deep blacks and light grain.',
      audio: 'Heavy training track, weight clank foley, breath sound kept low, punchy master.',
      tech: 'Premiere Pro, After Effects, DaVinci Resolve, 1080p master.'
    },
    'work_therapy': {
      footage: 'Calm nature and lifestyle footage: forest light, water, slow movement and quiet portraits.',
      work: [
        'Cut a slow therapeutic edit with long, soft transitions.',
        'Used gentle speed changes only, no hard cuts.',
        'Added soft text lines with fade in and out.',
        'Balanced the pace so the viewer can breathe.',
        'Closed on a still frame with a calm line.'
      ],
      look: 'Soft desaturated grade with lifted shadows, cool greens and warm skin.',
      audio: 'Ambient pad, soft piano, nature layers, wide and quiet master.',
      tech: 'Premiere Pro, DaVinci Resolve, 1080p master.'
    },
    'work_alfaz_ishq_sufiyana': {
      footage: 'Artist footage for Debolina Das: portrait takes, outdoor walk shots, close-ups and soft slow-motion moments, all vertical 4K.',
      work: [
        'Cut the edit on the vocal phrases of Alfaz x Ishq Sufiyana so every line has its own shot.',
        'Used smooth optical-flow slow motion on the expressions and the walk.',
        'Matched the cuts to the dhol and string accents without hard flashes.',
        'Added a soft light-leak overlay on the chorus and kept the rest clean.',
        'Closed on a slow push-in and a gentle fade.'
      ],
      look: 'Warm romantic grade: soft skin, creamy highlights, gentle contrast and a light film halation.',
      audio: 'Original song cleaned, vocal lifted slightly, reverb tail on the last line, -14 LUFS master.',
      tech: 'Premiere Pro 2026, After Effects, DaVinci Resolve, 1080x1920 60FPS master.'
    }
  };

  function keyOf(src) {
    if (!src) return '';
    var name = String(src).split('?')[0].split('/').pop();
    return name.replace(/\.(mp4|webm|mov)$/i, '').replace(/_1080p$/i, '');
  }

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>]/g, function (c) {
      return c === '&' ? '&amp;' : c === '<' ? '&lt;' : '&gt;';
    });
  }

  window.KXE_videoDetailBlock = function (src) {
    var d = DETAILS[keyOf(src)];
    if (!d) return '';

    var workHtml = d.work.map(function (w) {
      return '<li>' + esc(w) + '</li>';
    }).join('');

    return '' +
      '<div class="kxe-vdetail">' +
        '<div class="kxe-vdetail-head">' +
          '<span class="kxe-vdetail-title">Full Edit Breakdown</span>' +
          '<span class="kxe-vdetail-note">How this video was made</span>' +
        '</div>' +
        '<p class="kxe-vdetail-lead">' + esc(d.footage) + '</p>' +
        '<div class="kxe-vdetail-grid">' +
          '<div class="kxe-vdetail-card">' +
            '<h4>Editing Work</h4>' +
            '<ul>' + workHtml + '</ul>' +
          '</div>' +
          '<div class="kxe-vdetail-card">' +
            '<h4>Color &amp; Look</h4>' +
            '<p>' + esc(d.look) + '</p>' +
          '</div>' +
          '<div class="kxe-vdetail-card">' +
            '<h4>Sound Design</h4>' +
            '<p>' + esc(d.audio) + '</p>' +
          '</div>' +
          '<div class="kxe-vdetail-card">' +
            '<h4>Tools &amp; Delivery</h4>' +
            '<p>' + esc(d.tech) + '</p>' +
          '</div>' +
        '</div>' +
      '</div>';
  };
})();
