window.AUTHORED_CASE_BUNDLES = window.AUTHORED_CASE_BUNDLES || [];
window.AUTHORED_CASE_BUNDLES.push({
  id: 'blackglass-conservatory',
  title: 'The Blackglass Conservatory Affair',
  meta: {
    mysteryType: 'Whodunit',
    storyArchetype: 'Gothic Institutional',
    openingType: 'Social Arrival',
    openingLine: 'You arrive at Blackglass while the memorial gala is still pretending to be about grief.',
    resolutionType: 'Public Accusation'
  },
  falseAppearance: 'heart failure',
  opening: { id: 'social-arrival', label: 'Social Arrival' },
  narrativeArc: {
    setup: 'Blackglass asks everyone to perform reverence while old extortions continue breathing beneath the glass.',
    pressure: 'Every witness is telling the truth about their pain and lying about their position inside it.',
    pivot: 'Once the player realises the mist carried the murder, every alibi becomes a map question rather than a motive question.',
    climax: 'The final accusation must force Mara to speak the word survival where everyone expected ambition.'
  },
  setting: {
    type: 'conservatory-estate',
    label: 'Blackglass Conservatory',
    instanceName: 'Blackglass Conservatory',
    atmosphere: 'Moonlit panes, wet stone, donor perfume, and the hum of heat inside old glass.',
    murderSceneId: 'nocturne_house',
    rooms: [
      { id:'foyer', name:'Winter Foyer', fn:'anchor', desc:'Mourning coats, white flowers, and staff pretending the night is still formal.', exits:['palm_gallery','memorial_chapel'], objects:[{n:'guest book',i:'book',desc:'Donor names written in shaking hands.'}] },
      { id:'palm_gallery', name:'Palm Gallery', fn:'pressure', desc:'The gala heart of the conservatory, bright with lamps and carefully staged sorrow.', exits:['foyer','nocturne_house','curator_office','propagation_lab'], objects:[{n:'champagne rail',i:'rail',desc:'Fluted glasses and lipstick crescents.'},{n:'mourning program',i:'program',clue:'C-12'}] },
      { id:'nocturne_house', name:'Nocturne House', fn:'exposure', desc:'Night orchids hang over the bench where Lenora fell. The air still tastes metallic and sweet.', exits:['palm_gallery','furnace_walk'], isMurderScene:true, objects:[{n:'Lenora\'s body',i:'body',clue:'C-01'},{n:'bench rail',i:'rail',clue:'C-02'},{n:'misting valve',i:'valve',clue:'C-03'},{n:'catwalk hatch',i:'hatch',clue:'C-11'}] },
      { id:'curator_office', name:'Curator Office', fn:'concealment', desc:'Route maps, donor packets, and a warmth in one wall that should not be there.', exits:['palm_gallery','memorial_chapel'], objects:[{n:'dismissal letter',i:'letter',clue:'C-07'},{n:'warm-wall safe',i:'safe',puzzle:'safe'},{n:'route board',i:'board',clue:'C-06'}] },
      { id:'propagation_lab', name:'Propagation Lab', fn:'exposure', desc:'Tagged trays, masks, orchid dust, and all the practical miracles rich people mistake for beauty.', exits:['palm_gallery','furnace_walk'], objects:[{n:'missing ampoule tray',i:'tray',clue:'C-05'},{n:'herbarium drawer',i:'drawer',clue:'C-09',hint:'digit2'},{n:'sedative vial',i:'vial',clue:'C-13'}] },
      { id:'furnace_walk', name:'Furnace Walk', fn:'transition', desc:'Heat pipes, narrow planks, soot, and the service route the guests never imagine.', exits:['propagation_lab','nocturne_house','memorial_chapel'], objects:[{n:'misting log clipboard',i:'log',clue:'C-04'},{n:'pressure gauge',i:'gauge',hint:'digit3'},{n:'maintenance rung',i:'rung',clue:'C-10'}] },
      { id:'memorial_chapel', name:'Memorial Chapel', fn:'pressure', desc:'Stone walls, donor plaques, and a silence so practiced it feels rehearsed.', exits:['foyer','curator_office','furnace_walk'], objects:[{n:'brass donor plaque',i:'plaque',hint:'digit1'},{n:'Tomas\'s candle stand',i:'candles',clue:'C-08'},{n:'sale folio',i:'folio',desc:'Estate papers tucked beneath a prayer book.'}] }
    ]
  },
  victim: {
    name:'Lenora Ashdown',
    firstName:'Lenora',
    lastName:'Ashdown',
    title:'Lady',
    archetype:{ id:'fraud-architect', label:'The Fraud Architect', desc:'Built beauty on a scaffold of leverage and selective ruin.' },
    secret:'was preparing to frame Mara Vale for the conservatory fraud and cast the staff out with her'
  },
  method: {
    family:'poison-inhaled',
    label:'Poison (Inhaled)',
    desc:'Concentrated black orchid dust was released through the timed misting cycle.',
    vector:'misting-system aerosol',
    evidence:'Particulate residue in the airway and on the mist nozzle seam.',
    appearance:'heart failure'
  },
  motive: {
    family:'protection',
    label:'Protection',
    surface:'career preservation',
    deep:'fear of total ruin',
    desc:'Lenora was about to destroy Mara publicly, legally, and permanently.'
  },
  suspects: [
    {
      id:'suspect-01',
      name:'Mara Vale',
      firstName:'Mara',
      lastName:'Vale',
      archetype:'Controlled Survivor',
      suspectFunction:'Institutional Blocker',
      relationship:'Lenora\'s protege turned designated scapegoat',
      location:'palm_gallery',
      alibi:{ type:'partial', label:'Partial', desc:'Claims she remained visible in the gala crowd.' },
      secret:'She knew the safe existed and believed Lenora had placed her future inside it.',
      isCulprit:true,
      dialogueIntro:'Mara turns toward you with perfect posture and ruined eyes. "If this is about appearances, you may queue behind the donors."',
      dialogue:{
        victim:{ label:'Lenora', baseline:'Lenora Ashdown could make gratitude feel like debt. That was her great talent.', stressed:'She was difficult, yes. Important people often call that standards.', contradiction:'You do not understand the scale she worked on. She could end people with stationery.', breakthrough:'She was going to leave me holding every theft, every lie, every ruined name. She had already written the ending.' },
        alibi:{ label:'your alibi', baseline:'I was in the Palm Gallery. Half the room saw me.', stressed:'I stepped away for less than a minute. Less. That is all.', contradiction:'The route board should not prove anything. Staff move through that door all evening.', breakthrough:'I used the service way because I knew exactly how the house breathes. I wish I could say I only meant to frighten her.', contradictedBy:['C-04','C-06','C-11'], revealsOnBreakthrough:'C-10' },
        ledger:{ label:'the ledger', baseline:'There are always ledgers around Lenora. Numbers were how she loved people.', stressed:'Do not say I was afraid of paper. I was afraid of what she could make paper do.', contradiction:'That dismissal letter was not meant to be found before the gala ended.', breakthrough:'The ledger was a coffin with my name already engraved inside it.', contradictedBy:['C-07','C-14'], revealsOnBreakthrough:'C-07' },
        secret:{ label:'what she had on you', locked:true, unlockedBy:'C-07', baseline:'No.', stressed:'You have no right to that.', contradiction:'She knew about my father\'s records and my place in the fraud chain.', breakthrough:'She taught me how to save Blackglass, then arranged for me to die for it.', revealsOnBreakthrough:'C-14' }
      }
    },
    {
      id:'suspect-02',
      name:'Gideon Ashdown',
      firstName:'Gideon',
      lastName:'Ashdown',
      archetype:'Polished Heir',
      suspectFunction:'Obvious Beneficiary',
      relationship:'Stepson raised to smile at his own exclusion',
      location:'memorial_chapel',
      alibi:{ type:'dependent', label:'Dependent', desc:'Says Tomas saw him in the chapel during the collapse.' },
      secret:'He had drafted a land sale to keep the estate solvent before Lenora could block it again.',
      isCulprit:false,
      dialogueIntro:'Gideon looks at the candles instead of at you. "If you want me to pretend I loved her cleanly, you are late."',
      dialogue:{
        victim:{ label:'Lenora', baseline:'She was my family in the legal sense and my creditor in every other one.', stressed:'You think inheritance is a motive because it is tidy. Families are never tidy.', contradiction:'Yes, I wanted her stopped. That is not the same as wanting her dead under glass.', breakthrough:'I had already chosen sale over war. Her death made everything worse.', contradictedBy:['C-12'], revealsOnBreakthrough:'C-12' },
        alibi:{ label:'your alibi', baseline:'I was in the chapel with the condolence book.', stressed:'Tomas saw me there. Ask him.', contradiction:'Not for the full window, no. I stepped out to take a call about the land.', breakthrough:'I hid the sale because scandal kills property faster than grief.', contradictedBy:['C-08'], revealsOnBreakthrough:'C-12' },
        secret:{ label:'the sale papers', locked:true, unlockedBy:'C-12', baseline:'Those are not part of this.', stressed:'I was trying to save the estate from her vanity.', contradiction:'Yes, I planned to sell the outer grounds.', breakthrough:'If she had lived another month, Blackglass would have devoured itself anyway.', revealsOnBreakthrough:'C-12' }
      }
    },
    {
      id:'suspect-03',
      name:'Dr. Elio Serrin',
      firstName:'Elio',
      lastName:'Serrin',
      archetype:'Wounded Intellectual',
      suspectFunction:'Means Suspect',
      relationship:'Botanist whose work Lenora used and renamed',
      location:'propagation_lab',
      alibi:{ type:'partial', label:'Partial', desc:'Claims he was calibrating humidity controls.' },
      secret:'He still kept Lenora\'s letters and could not bear to destroy them.',
      isCulprit:false,
      dialogueIntro:'Elio removes his gloves finger by finger. "If this becomes a story about expertise, I assure you everyone will choose the wrong expert."',
      dialogue:{
        victim:{ label:'Lenora', baseline:'Lenora understood beauty as ownership. That included people.', stressed:'I am allowed to resent the dead. Please do not mistake that for confession.', contradiction:'She stole my work, not my discipline.', breakthrough:'I knew exactly how the system could kill. That is why I knew so quickly this was deliberate.', contradictedBy:['C-05'], revealsOnBreakthrough:'C-05' },
        alibi:{ label:'your alibi', baseline:'I was in the lab, checking the mist balance. Ask Inez what was malfunctioning all week.', stressed:'No, I cannot prove every second. Plants rarely provide witness statements.', contradiction:'The vial is mine. It is for specimen sedation, not murder.', breakthrough:'I hid the vial because I knew how badly it would look next to a dead patron.', contradictedBy:['C-13'], revealsOnBreakthrough:'C-13' },
        orchids:{ label:'the orchids', baseline:'Blackglass Nocturne sheds dangerous dust when mishandled.', stressed:'You should all have been wearing masks in there.', contradiction:'Someone used my knowledge, yes. Not my hand.', breakthrough:'The mist cycle would carry the dust better than any direct vessel. That was the cleverness of it.', contradictedBy:['C-03'], revealsOnBreakthrough:'C-03' }
      }
    },
    {
      id:'suspect-04',
      name:'Inez Rourke',
      firstName:'Inez',
      lastName:'Rourke',
      archetype:'Blunt Caretaker',
      suspectFunction:'Liar with Innocent Secret',
      relationship:'Restoration lead whose family was ground down by patronage',
      location:'curator_office',
      alibi:{ type:'false', label:'FALSE', desc:'Lied about her route to hide restoration records.' },
      secret:'She hid damaged restoration ledgers that would implicate her brother in forgery clean-up, not murder.',
      isCulprit:false,
      dialogueIntro:'Inez crosses her arms before you speak. "If you want the polished version, ask the trustees. If you want the real one, keep up."',
      dialogue:{
        victim:{ label:'Lenora', baseline:'Lenora saved buildings the way butchers save knives.', stressed:'Don\'t ask me to grieve someone who invoiced mercy.', contradiction:'I hated her. Plenty of us did.', breakthrough:'Hating her did not make me the one who used the mist.', contradictedBy:['C-11'], revealsOnBreakthrough:'C-04' },
        alibi:{ label:'your alibi', baseline:'I was where I said I was not. Happy?', stressed:'I was hiding paperwork, not corpses.', contradiction:'Those records would bury my brother for work Lenora ordered.', breakthrough:'I lied because the living still need protecting. Lenora no longer does.', contradictedBy:['C-09'], revealsOnBreakthrough:'C-09' },
        route:{ label:'the furnace walk', baseline:'Staff use it when donors are in the way.', stressed:'You can move half the house through that passage if nobody is looking.', contradiction:'No, I did not see Mara there. I saw someone moving like they didn\'t want to be heard.', breakthrough:'Once you know the route, the gala room becomes a mask. That is all.', contradictedBy:['C-04'], revealsOnBreakthrough:'C-11' }
      }
    },
    {
      id:'suspect-05',
      name:'Tomas Varga',
      firstName:'Tomas',
      lastName:'Varga',
      archetype:'Stoic Protector',
      suspectFunction:'Knowledge Holder',
      relationship:'Groundskeeper whose family stayed only while Lenora allowed it',
      location:'memorial_chapel',
      alibi:{ type:'partial', label:'Partial', desc:'Omitted several minutes after the collapse.' },
      secret:'He saw Mara emerge from the furnace route and hesitated because he knew what Lenora was capable of.',
      isCulprit:false,
      dialogueIntro:'Tomas keeps his hands clasped behind his back. "If you want clean answers, ask people with clean stakes."',
      dialogue:{
        victim:{ label:'Lenora', baseline:'She could keep a roof over your family and take it away in the same sentence.', stressed:'That is not hatred. That is arithmetic.', contradiction:'I did my duty for her because I had children to think about.', breakthrough:'When people call that loyalty, they mean fear with a uniform on.', contradictedBy:['C-08'], revealsOnBreakthrough:'C-08' },
        alibi:{ label:'your alibi', baseline:'I was moving between the chapel and the boiler stair.', stressed:'I delayed the bell. A few seconds. I am not proud of it.', contradiction:'I saw someone leaving the service route and chose not to name them yet.', breakthrough:'I knew what Lenora had done to Mara. I still should have rung sooner.', contradictedBy:['C-04','C-06'], revealsOnBreakthrough:'C-08' },
        route:{ label:'the service route', baseline:'Guests never see how near the walls carry you.', stressed:'From the furnace walk you can hear the mist click open.', contradiction:'Yes. A person could enter Nocturne House unseen from there.', breakthrough:'The house did not murder her. Someone who knew its breath did.', contradictedBy:['C-11'], revealsOnBreakthrough:'C-11' }
      }
    }
  ],
  culpritIdx: 0,
  clues: [
    { id:'C-01', type:'Forensic', pointsTo:'method', conclusion:'death-was-murder', room:'nocturne_house', description:'Lenora\'s airway carries black orchid particulate inconsistent with ordinary collapse.', evidence:'Pollen residue in mouth and lungs.', revealText:'The body refuses the heart-failure story the room wants.' },
    { id:'C-02', type:'Physical', pointsTo:'identity', conclusion:'culprit-at-scene', room:'nocturne_house', description:'A broken clasp from Mara\'s greenhouse glove catches beneath the bench rail.', evidence:'Custom blackglass curator glove fitting.' },
    { id:'C-03', type:'Mechanical', pointsTo:'delivery', conclusion:'delivery-vector', room:'nocturne_house', description:'The misting valve was adjusted by hand minutes before Lenora entered.', evidence:'Fresh condensation and tampered nozzle seam.', revealText:'The killer used the room itself as the weapon.' },
    { id:'C-04', type:'Documentary', pointsTo:'opportunity', conclusion:'route-window', room:'furnace_walk', description:'The maintenance clipboard shows a manual mist override during the donor toast.', evidence:'Unsigned override at 19:44.', revealText:'Someone on the staff route could act without crossing the gala floor.' },
    { id:'C-05', type:'Physical', pointsTo:'method', conclusion:'means-source', room:'propagation_lab', description:'One ampoule of concentrated orchid dust is missing from the propagation tray.', evidence:'Inventory gap and powder trace.', revealText:'The means came from expertise, not improvisation.' },
    { id:'C-06', type:'Documentary', pointsTo:'identity', conclusion:'presence-confirmed', room:'curator_office', description:'Route board notations and key overrides place Mara near Nocturne House off the public path.', evidence:'Override tick beside Mara\'s curator key code.' },
    { id:'C-07', type:'Documentary', pointsTo:'motive', conclusion:'motive-established', room:'curator_office', description:'Lenora drafted a letter dismissing Mara and assigning the fraud trail to her alone.', evidence:'Unsigned dismissal letter with legal annotations.', revealText:'The case stops being about ambition and becomes about survival.' },
    { id:'C-08', type:'Testimonial', pointsTo:'motive', conclusion:'motive-corroborated', room:'memorial_chapel', description:'Tomas heard Lenora tell Mara she would "bury you with the ledgers."', evidence:'Witness testimony from the boiler stair.' },
    { id:'C-09', type:'Circumstantial', pointsTo:'motive', conclusion:'motive-depth', room:'propagation_lab', description:'Herbarium notes show Mara correcting false acquisition records she did not create.', evidence:'Mara\'s annotations beside Lenora\'s forged signatures.', revealText:'Mara had been cleaning a crime she did not begin.' },
    { id:'C-10', type:'Forensic', pointsTo:'identity', conclusion:'physical-trace', room:'furnace_walk', description:'Glass fibre from Mara\'s protective sleeve is caught in the catwalk rung splinter.', evidence:'Unique blackglass-thread weave.' },
    { id:'C-11', type:'Circumstantial', pointsTo:'method', conclusion:'route-explained', room:'nocturne_house', description:'The catwalk hatch connects furnace walk to the mist controls without crossing the gala.', evidence:'Clean soot transfer and fresh hatch scratch.', revealText:'Access, not spectacle, explains the murder.' },
    { id:'C-12', type:'Documentary', pointsTo:'red_herring', conclusion:'gideon-red-herring', room:'palm_gallery', description:'Gideon\'s sale folio screams motive and money, but not method or route.', evidence:'Unsigned property sale agreement.', collapsedBy:'C-11' },
    { id:'C-13', type:'Physical', pointsTo:'red_herring', conclusion:'elio-red-herring', room:'propagation_lab', description:'Elio\'s sedative vial looks damning until the mist method is understood.', evidence:'Specimen sedative with lab tags still attached.', collapsedBy:'C-05' },
    { id:'C-14', type:'Ledger', pointsTo:'motive', conclusion:'safe-ledger', room:'curator_office', description:'Inside the warm-wall safe sits Lenora\'s ledger of blackmail, fraud, and the plan to end Mara publicly.', evidence:'Ledger pages naming Mara as sole fall person.', gatedByPuzzle:'safe', revealText:'The ledger gives the murder its final emotional grammar.' }
  ],
  timeline: [
    { time:'19:10', actor:'Guests', action:'Memorial gala gathers under glass and donor speeches begin.', tag:'setup' },
    { time:'19:18', actor:'Lenora Ashdown', action:'Lenora corners Mara in the curator office and outlines the blame she will carry.', tag:'tension' },
    { time:'19:30', actor:'Mara Vale', action:'Mara primes the Nocturne House misting line through the service route.', tag:'opportunity' },
    { time:'19:45', actor:'Mara Vale (unobserved)', action:'The mist carries black orchid dust and Lenora collapses under staged medical signs.', tag:'murder', isMurder:true },
    { time:'19:47', actor:'Tomas Varga', action:'Tomas sees movement at the furnace walk and delays the alarm for one disastrous beat.', tag:'discovery' },
    { time:'19:55', actor:'All', action:'The house closes ranks and begins lying in different directions.', tag:'aftermath' }
  ],
  leads: [
    { id:'L1', state:'active', title:'Disprove the heart-failure story', hint:'Start with the body and the misting hardware.', resolvedBy:['C-01','C-03'] },
    { id:'L2', state:'active', title:'Find who could move through the house unseen', hint:'Staff routes matter more than public motives.', resolvedBy:['C-04','C-11'] },
    { id:'L3', state:'active', title:'Place the right suspect on that route', hint:'Look for key overrides and physical trace.', resolvedBy:['C-02','C-06','C-10'] },
    { id:'L4', state:'active', title:'Understand what Lenora was about to do to Mara', hint:'Paper tells the truth this house refuses.', resolvedBy:['C-07','C-08','C-09'] },
    { id:'L5', state:'latent', title:'Open the warm-wall safe', hint:'Three digits are hidden in plain sight.', resolvedBy:['C-14'], requires:['C-07'] },
    { id:'L6', state:'active', title:'Clear the loud false motives', hint:'Gideon and Elio look dangerous for different reasons.', resolvedBy:['C-12','C-13'] },
    { id:'L7', state:'dormant', title:'Break Mara in the final confrontation', hint:'Return with route, motive, and timing all aligned.', resolvedBy:['breakthrough'], requires:['C-11','C-14'] }
  ],
  reveals: [],
  scenes: [
    { id:'SC-01', act:'Act I', role:'opening', title:'Winter Under Glass', trigger:{ type:'enter-room', roomId:'foyer' }, narration:'The memorial gala is all frost, candlelight, and rehearsed reverence. Nobody here looks ready for an ordinary death.', reveal:{ type:'unlock', text:'Opening scene established: public grief is part of the case machinery.' } },
    { id:'SC-02', act:'Act I', role:'search', title:'The Body And The Mist', trigger:{ type:'enter-room', roomId:'nocturne_house' }, narration:'The orchids make the room feel curated even now. The body has not been granted the same mercy.', reveal:{ type:'unlock', text:'The murder scene is active: body, valve, and route now matter more than etiquette.' } },
    { id:'SC-03', act:'Act I', role:'pivot', title:'The House Refuses The Diagnosis', trigger:{ type:'discover-clue', clueId:'C-01' }, narration:'Whatever Blackglass has been telling itself about stress and age, the body has begun to answer back.' },
    { id:'SC-04', act:'Act II', role:'interview', title:'Paper In The Chapel', trigger:{ type:'enter-room', roomId:'memorial_chapel' }, narration:'The chapel makes people lower their voices, not their guard. This is where self-pity turns articulate.' },
    { id:'SC-05', act:'Act II', role:'search', title:'The Lab Keeps Better Memory', trigger:{ type:'enter-room', roomId:'propagation_lab', requiresClues:['C-01'] }, narration:'Here the glamour thins. Every tray, mask, and handwritten warning belongs to the real house beneath the donor version.' },
    { id:'SC-06', act:'Act II', role:'search', title:'Heat In The Wall', trigger:{ type:'enter-room', roomId:'furnace_walk', requiresClues:['C-04'] }, narration:'The wall space behind Blackglass feels like the skeleton of a lie: hot, narrow, and made for unseen passage.' },
    { id:'SC-07', act:'Act III', role:'reveal', title:'The Ledger In The Warm Wall', trigger:{ type:'discover-clue', clueId:'C-14' }, narration:'With the safe open, the case stops asking who had reason to hate Lenora and starts asking who she had marked for destruction next.', reveal:{ type:'confirmation', text:'Safe ledger opened: Mara\'s deeper motive is now explicit.' } },
    { id:'SC-08', act:'Act III', role:'confrontation', title:'Return To Nocturne House', trigger:{ type:'enter-room', roomId:'nocturne_house', requiresClues:['C-11','C-14'] }, narration:'Now the room reads differently. What first looked ceremonial now looks engineered down to the breath.' },
    { id:'SC-09', act:'Act III', role:'accusation', title:'Blackglass', trigger:{ type:'talk-suspect', suspectId:'suspect-01', requiresClues:['C-14'], requiresRevealTypes:['confirmation'] }, narration:'Mara has run out of curated language. What remains is the shape of what she feared Lenora would do next.' }
  ],
  puzzle: {
    id:'safe',
    combo:'614',
    digits:[6,1,4],
    hints:{
      digit1:'On the back edge of the brass donor plaque: 6.',
      digit2:'Inside the herbarium drawer lip, pencilled faintly: 1.',
      digit3:'Stamped on the pressure gauge casing: 4.'
    },
    revealsClue:'C-14'
  },
  seedSignature: {
    setting_category:'conservatory-estate',
    mystery_type:'whodunit',
    story_archetype:'gothic-institutional',
    method_family:'poison-inhaled',
    delivery_vector:'misting-system-aerosol',
    motive_family:'protection',
    victim_archetype:'fraud-architect',
    culprit_function:'institutional-blocker',
    opening_type:'social-arrival',
    resolution_type:'public-accusation',
    false_appearance:'heart-failure'
  },
  selectionDebug: {
    source:{ chosen:'Authored Bundle: Blackglass Conservatory', options:[{ label:'Blackglass authored case', score:999 }] }
  }
});
