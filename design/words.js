/* Words that are the same for every function. Names, dates and the words of each function come from CLIENT, made by make.py and functions.py. */
const EVENT={start:CLIENT.start,over:CLIENT.over,map:CLIENT.map,whatsapp:CLIENT.whatsapp,photos:CLIENT.photos,
  en:{next:'See the date',other:'తెలుగు',otherLabel:'Show in Telugu',
    dateTitle:'Save the date',dateHow:'Rub the three gold coins',show:'Show the date',photoTitle:'Our moments',prev:'Previous photo',fwd:'Next photo',
    countTitle:'Counting the days',units:['Days','Hours','Minutes','Seconds'],after:'Thank you for your blessings',eventsTitle:'The celebrations',
    placeTitle:'Where we meet',mapBtn:'Open in Google Maps',
    rsvpTitle:'Will you join us?',nameL:'Your name',yes:'Yes, we will come',no:'Sorry, we cannot',guestsL:'How many of you',less:'One fewer',more:'One more',wishL:'Your wishes (optional)',send:'Reply on WhatsApp',sendHow:'WhatsApp opens with your reply written. You press send there.',needName:'Please write your name first',
    msg(n,y,g,w){const wed=`${this.occasion} on ${this.dateLine}`;return `Hello, this is ${n}.\n${y?`Yes, we will come to ${wed}.\nNumber of guests: ${g}`:`Sorry, we cannot come to ${wed}.`}${w?`\n${w}`:''}`},
    bless:'Your blessings mean everything to us',again:'Open the doors again',sample:CLIENT.sample?'Sample names, photos, dates and places':'',...CLIENT.en},
  te:{next:'తేదీ చూడండి',other:'English',otherLabel:'Show in English',
    dateHow:'మూడు బంగారు నాణేలను రుద్దండి',show:'తేదీ చూపించు',photoTitle:'మా మధుర క్షణాలు',prev:'ముందటి ఫోటో',fwd:'తరువాతి ఫోటో',
    units:['రోజులు','గంటలు','నిమిషాలు','సెకన్లు'],after:'మీ ఆశీస్సులకు ధన్యవాదాలు',
    mapBtn:'గూగుల్ మ్యాప్స్‌లో చూడండి',
    rsvpTitle:'మీరు వస్తున్నారా?',nameL:'మీ పేరు',yes:'తప్పకుండా వస్తాం',no:'క్షమించండి, రాలేం',guestsL:'ఎంతమంది వస్తారు',less:'ఒకరిని తగ్గించు',more:'ఒకరిని పెంచు',wishL:'మీ శుభాకాంక్షలు (రాయకపోయినా పర్వాలేదు)',send:'వాట్సాప్‌లో తెలపండి',sendHow:'మీ జవాబుతో వాట్సాప్ తెరుచుకుంటుంది. అక్కడ మీరే పంపాలి.',needName:'ముందు మీ పేరు రాయండి',
    msg(n,y,g,w){const wed=`${this.dateLine}న జరిగే ${this.occasion}`;return `నమస్తే, నేను ${n}.\n${y?`${wed} తప్పకుండా వస్తాం.\nవచ్చేవారి సంఖ్య: ${g}`:`క్షమించండి, ${wed} రాలేకపోతున్నాం.`}${w?`\n${w}`:''}`},
    bless:'మీ ఆశీస్సులే మాకు కొండంత అండ',again:'మళ్ళీ తలుపులు తెరవండి',sample:CLIENT.sample?'పేర్లు, ఫోటోలు, తేదీలు, వేదికలు నమూనా మాత్రమే':'',...CLIENT.te}
};
