import React, { createContext, useContext, useEffect, useMemo, useRef, useState } from 'react';
import {
  AudioLines, Bell, CalendarDays, Check, ChevronDown, ChevronRight,
  Clock3, Dumbbell, Flame, Home, ListChecks, MoreHorizontal, Pause, Pencil, Leaf,
  Phone, Play, Plus, Settings2, Sparkles, TrendingUp, X,
} from 'lucide-react';

const A = (folder, name) => `/rudra_asset_collection/${folder}/${name}.png`;
const V = (folder, name) => `/voice-agent-assets/${folder}/${name}.png`;
const API = (path) => `${(import.meta.env.VITE_API_BASE_URL || '').replace(/\/$/, '')}${path}`;
const LanguageContext = createContext({ language: 'en-IN', t: (key) => key });
const useT = () => useContext(LanguageContext).t;
const languageOptions = [
  ['en-IN','English'],['hi-IN','हिन्दी'],['bn-IN','বাংলা'],['ta-IN','தமிழ்'],['te-IN','తెలుగు'],
  ['mr-IN','मराठी'],['gu-IN','ગુજરાતી'],['kn-IN','ಕನ್ನಡ'],['ml-IN','മലയാളം'],['pa-IN','ਪੰਜਾਬੀ'],['od-IN','ଓଡ଼ିଆ'],
];

const copy = {
  'en-IN': { home:'Home', workouts:'Workouts', plan:'Plan', voice:'Voice Agent', notifications:'Notifications', greeting:'Good evening, Trishit', train:'Let’s train today.', consistencyLine:'A small, consistent effort builds a stronger you.', streak:'Day Streak', thisWeek:'This Week', totalTime:'Total Time', todayWorkout:'Today’s Workout', viewPlan:'View Plan', rudraAgent:'Rudra Agent', fitnessCompanion:'Your AI fitness companion', voicePromo:'Get calls, reminders and personalized coaching in your voice, on your schedule.', setVoice:'Set a Voice Agent', progress:'Your Progress', vsLastWeek:'vs. last week', volume:'Volume', totalReps:'Total Reps', time:'Time', tracker:'Consistency Tracker', lastFourWeeks:'Your workout activity over the last 4 weeks.', thisMonth:'This Month', consistency:'Consistency', trainTrack:'Train. Track. Progress.', logExercises:'Log your exercises, sets and weights with focus.', edit:'Edit', exercise:'Exercise', set:'Set', weight:'Weight (kg)', reps:'Reps', done:'Done', addExercise:'Add Exercise', exercises:'Exercises', startTimer:'Start workout timer', pauseTimer:'Pause workout timer', trainingPlan:'Your Training Plan.', planIntro:'Build, customize and stay consistent with a plan that fits you.', weeklyPlan:'Weekly Plan', splitIntro:'Your current training split and schedule.', editPlan:'Edit Plan', editDay:'Edit Day', templates:'Plan Templates', templatesIntro:'Ready-made training splits you can use or customize.', current:'Current', buildPlan:'Build Your Own Plan', buildPlanIntro:'Create a custom split, set days, and add your own exercises.', recover:'Recover, reset and get ready for the week.', trainIntention:'Train with steady form and intention.', restDay:'A day to recover.', restIsPlan:'Rest is part of the plan.', outbound:'OUTBOUND VOICE AGENT', voiceTitle:'Design your fitness agent.', voiceIntro:'Build a personalized calling routine with a visual flow.', phoneReminders:'PHONE REMINDERS', routine:'Set up your calling routine', routineIntro:'Choose a number and a time. Rudra will call only after you opt in.', callingReady:'Calling ready', indusSetup:'Indus setup needed', serviceOffline:'Reminder service offline', finishSetup:'Finish Indus calling setup', startService:'Start the reminder service first', indusSetupHelp:'Set up the outbound agent and phone connection in Indus, then add the required IDs to the project environment.', localSetupHelp:'Run the Python reminder API beside Vite. Open the setup guide for the exact values and locations.', setupGuide:'Setup guide', phoneNumber:'Phone number', reminder:'Reminder', gymSession:'Gym session', proteinHabit:'Protein / nutrition habit', callTime:'Call time', timezone:'Timezone', preferredLanguage:'Call language', consent:'I agree Rudra can call this number at the time I set. I can pause or delete the reminder anytime.', saveReminder:'Save daily reminder', saving:'Saving…', testCall:'Place test call now', yourReminders:'Your reminders', emptyReminders:'No reminders saved yet.', dailyAt:'Daily at', pauseReminder:'Pause reminder', resumeReminder:'Resume reminder', deleteReminder:'Delete reminder', visualPreview:'Call preview', callPreviewText:'Rudra will use your selected language and reminder details for this call.', gotIt:'Got it', optInSave:'Opt in to calls before saving this reminder.', reminderSaved:'Reminder saved. Rudra will call at the time you chose.', reminderSavedSetup:'Reminder saved. Finish the Indus calling setup before calls can start.', optInTest:'Opt in to calls before placing a test call.', confirmCall:'Place a real call now to', callStarted:'Call started. Attempt ID:', requestFailed:'The request could not be completed.', mon:'Mon', tue:'Tue', wed:'Wed', thu:'Thu', fri:'Fri', sat:'Sat', sun:'Sun', push:'Push', pull:'Pull', legs:'Legs', rest:'Rest', upperLower:'Upper / Lower', fullBody:'Full Body', sixDay:'6 days · Strength & Hypertrophy', fourDay:'4 days · Balanced & Sustainable', threeDay:'3 days · General Fitness' },
  'hi-IN': { home:'होम', workouts:'वर्कआउट', plan:'योजना', voice:'वॉइस एजेंट', notifications:'सूचनाएँ', greeting:'शुभ संध्या, त्रिशित', train:'आज ट्रेनिंग करें।', consistencyLine:'छोटी, नियमित कोशिश आपको मजबूत बनाती है।', streak:'लगातार दिन', thisWeek:'इस सप्ताह', totalTime:'कुल समय', todayWorkout:'आज का वर्कआउट', viewPlan:'योजना देखें', rudraAgent:'रुद्र एजेंट', fitnessCompanion:'आपका AI फिटनेस साथी', voicePromo:'अपनी भाषा में कॉल, रिमाइंडर और निजी कोचिंग पाएँ।', setVoice:'वॉइस एजेंट सेट करें', progress:'आपकी प्रगति', vsLastWeek:'पिछले सप्ताह से', volume:'कुल भार', totalReps:'कुल रेप्स', time:'समय', tracker:'नियमितता ट्रैकर', lastFourWeeks:'पिछले 4 हफ्तों की आपकी गतिविधि।', thisMonth:'इस महीने', consistency:'नियमितता', trainTrack:'ट्रेन करें। ट्रैक करें। आगे बढ़ें।', logExercises:'अपने व्यायाम, सेट और वजन दर्ज करें।', edit:'संपादित करें', exercise:'व्यायाम', set:'सेट', weight:'वजन (kg)', reps:'रेप्स', done:'पूरा', addExercise:'व्यायाम जोड़ें', exercises:'व्यायाम', startTimer:'टाइमर शुरू करें', pauseTimer:'टाइमर रोकें', trainingPlan:'आपकी ट्रेनिंग योजना।', planIntro:'अपनी जरूरत के अनुसार योजना बनाएं और नियमित रहें।', weeklyPlan:'साप्ताहिक योजना', splitIntro:'आपका मौजूदा ट्रेनिंग शेड्यूल।', editPlan:'योजना बदलें', editDay:'दिन बदलें', templates:'योजना टेम्पलेट', templatesIntro:'तैयार ट्रेनिंग योजनाएँ चुनें या बदलें।', current:'मौजूदा', buildPlan:'अपनी योजना बनाएँ', buildPlanIntro:'दिन चुनें और व्यायाम जोड़ें।', recover:'आराम करें और अगले सप्ताह के लिए तैयार हों।', trainIntention:'सही तरीके और ध्यान से ट्रेन करें।', restDay:'आराम का दिन।', restIsPlan:'आराम भी योजना का हिस्सा है।', outbound:'आउटबाउंड वॉइस एजेंट', voiceTitle:'अपना फिटनेस एजेंट बनाएँ।', voiceIntro:'अपनी कॉल दिनचर्या तय करें।', phoneReminders:'फोन रिमाइंडर', routine:'कॉल दिनचर्या सेट करें', routineIntro:'नंबर और समय चुनें। आपकी अनुमति के बाद ही कॉल होगी।', callingReady:'कॉल तैयार', indusSetup:'Indus सेटअप बाकी', serviceOffline:'रिमाइंडर सेवा बंद', finishSetup:'Indus कॉल सेटअप पूरा करें', startService:'पहले रिमाइंडर सेवा शुरू करें', indusSetupHelp:'Indus में आउटबाउंड एजेंट और फोन कनेक्शन सेट करें, फिर जरूरी ID जोड़ें।', localSetupHelp:'Vite के साथ Python रिमाइंडर API चलाएँ। सही जानकारी के लिए सेटअप गाइड देखें।', setupGuide:'सेटअप गाइड', phoneNumber:'फोन नंबर', reminder:'रिमाइंडर', gymSession:'जिम सेशन', proteinHabit:'प्रोटीन / पोषण', callTime:'कॉल का समय', timezone:'समय क्षेत्र', preferredLanguage:'कॉल की भाषा', consent:'मैं सहमत हूँ कि तय समय पर Rudra इस नंबर पर कॉल कर सकता है। मैं कभी भी रोक या हटा सकता हूँ।', saveReminder:'रोज़ का रिमाइंडर सेव करें', saving:'सेव हो रहा है…', testCall:'अभी टेस्ट कॉल करें', yourReminders:'आपके रिमाइंडर', emptyReminders:'अभी कोई रिमाइंडर सेव नहीं है।', dailyAt:'हर दिन', pauseReminder:'रिमाइंडर रोकें', resumeReminder:'रिमाइंडर फिर शुरू करें', deleteReminder:'रिमाइंडर हटाएँ', visualPreview:'कॉल प्रीव्यू', callPreviewText:'कॉल में चुनी हुई भाषा और रिमाइंडर विवरण इस्तेमाल होंगे।', gotIt:'ठीक है', optInSave:'रिमाइंडर सेव करने से पहले कॉल की अनुमति दें।', reminderSaved:'रिमाइंडर सेव हो गया। चुने समय पर कॉल होगी।', reminderSavedSetup:'रिमाइंडर सेव हुआ। कॉल शुरू करने के लिए Indus सेटअप पूरा करें।', optInTest:'टेस्ट कॉल से पहले कॉल की अनुमति दें।', confirmCall:'क्या अभी इस नंबर पर कॉल करें:', callStarted:'कॉल शुरू हुई। प्रयास ID:', requestFailed:'अनुरोध पूरा नहीं हो सका।', mon:'सोम', tue:'मंगल', wed:'बुध', thu:'गुरु', fri:'शुक्र', sat:'शनि', sun:'रवि', push:'पुश', pull:'पुल', legs:'लेग्स', rest:'आराम', upperLower:'अपर / लोअर', fullBody:'फुल बॉडी', sixDay:'6 दिन · ताकत और मांसपेशियाँ', fourDay:'4 दिन · संतुलित ट्रेनिंग', threeDay:'3 दिन · सामान्य फिटनेस' },
  'ta-IN': { home:'முகப்பு', workouts:'உடற்பயிற்சி', plan:'திட்டம்', voice:'குரல் முகவர்', notifications:'அறிவிப்புகள்', greeting:'மாலை வணக்கம், திரிஷித்', train:'இன்று பயிற்சி செய்வோம்.', consistencyLine:'சிறிய, தொடர்ச்சியான முயற்சி உங்களை வலுவாக்கும்.', streak:'தொடர் நாட்கள்', thisWeek:'இந்த வாரம்', totalTime:'மொத்த நேரம்', todayWorkout:'இன்றைய பயிற்சி', viewPlan:'திட்டத்தைப் பார்க்க', rudraAgent:'ருத்ரா முகவர்', fitnessCompanion:'உங்கள் AI உடற்பயிற்சி துணை', voicePromo:'உங்கள் மொழியில் அழைப்புகள், நினைவூட்டல்கள் மற்றும் பயிற்சி.', setVoice:'குரல் முகவரை அமை', progress:'உங்கள் முன்னேற்றம்', vsLastWeek:'கடந்த வாரத்துடன்', volume:'மொத்த எடை', totalReps:'மொத்த ரெப்ஸ்', time:'நேரம்', tracker:'தொடர்ச்சி கண்காணிப்பு', lastFourWeeks:'கடந்த 4 வார உடற்பயிற்சி செயல்பாடு.', thisMonth:'இந்த மாதம்', consistency:'தொடர்ச்சி', trainTrack:'பயிற்சி. கண்காணி. முன்னேறு.', logExercises:'உடற்பயிற்சி, செட், எடையைப் பதிவு செய்யுங்கள்.', edit:'திருத்து', exercise:'பயிற்சி', set:'செட்', weight:'எடை (கிலோ)', reps:'ரெப்ஸ்', done:'முடிந்தது', addExercise:'பயிற்சி சேர்', exercises:'பயிற்சிகள்', startTimer:'நேரத்தைத் தொடங்கு', pauseTimer:'நேரத்தை நிறுத்து', trainingPlan:'உங்கள் பயிற்சி திட்டம்.', planIntro:'உங்களுக்கு ஏற்ற திட்டத்தை அமைத்து தொடருங்கள்.', weeklyPlan:'வார திட்டம்', splitIntro:'உங்கள் தற்போதைய பயிற்சி அட்டவணை.', editPlan:'திட்டத்தைத் திருத்து', editDay:'நாளைத் திருத்து', templates:'திட்ட மாதிரிகள்', templatesIntro:'தயார் பயிற்சி திட்டங்களைத் தேர்வு செய்யுங்கள்.', current:'தற்போதைய', buildPlan:'உங்கள் திட்டத்தை உருவாக்கு', buildPlanIntro:'நாட்களை அமைத்து பயிற்சிகளைச் சேர்க்கவும்.', recover:'ஓய்வெடுத்து அடுத்த வாரத்திற்கு தயாராகுங்கள்.', trainIntention:'கவனத்துடன் சரியான முறையில் பயிற்சி செய்யுங்கள்.', restDay:'ஓய்வு நாள்.', restIsPlan:'ஓய்வும் திட்டத்தின் ஒரு பகுதி.', outbound:'வெளிச்செல்லும் குரல் முகவர்', voiceTitle:'உங்கள் உடற்பயிற்சி முகவரை வடிவமைக்கவும்.', voiceIntro:'தனிப்பட்ட அழைப்பு அட்டவணையை அமைக்கவும்.', phoneReminders:'தொலைபேசி நினைவூட்டல்கள்', routine:'அழைப்பு அட்டவணையை அமைக்கவும்', routineIntro:'எண்ணையும் நேரத்தையும் தேர்ந்தெடுக்கவும். அனுமதிக்குப் பிறகே அழைப்பு வரும்.', callingReady:'அழைப்பிற்கு தயார்', indusSetup:'Indus அமைப்பு தேவை', serviceOffline:'நினைவூட்டல் சேவை முடங்கியது', finishSetup:'Indus அழைப்பு அமைப்பை முடிக்கவும்', startService:'முதலில் நினைவூட்டல் சேவையைத் தொடங்கவும்', indusSetupHelp:'Indus இல் agent மற்றும் தொலைபேசி இணைப்பை அமைத்து தேவையான ID-களைச் சேர்க்கவும்.', localSetupHelp:'Vite உடன் Python நினைவூட்டல் API-ஐ இயக்கவும். விவரங்களுக்கு அமைப்பு வழிகாட்டியைப் பார்க்கவும்.', setupGuide:'அமைப்பு வழிகாட்டி', phoneNumber:'தொலைபேசி எண்', reminder:'நினைவூட்டல்', gymSession:'உடற்பயிற்சி நேரம்', proteinHabit:'புரதம் / ஊட்டச்சத்து', callTime:'அழைப்பு நேரம்', timezone:'நேர மண்டலம்', preferredLanguage:'அழைப்பு மொழி', consent:'தேர்ந்த நேரத்தில் Rudra இந்த எண்ணிற்கு அழைக்கலாம் என ஒப்புக்கொள்கிறேன். எப்போது வேண்டுமானாலும் நிறுத்தலாம் அல்லது நீக்கலாம்.', saveReminder:'தினசரி நினைவூட்டலைச் சேமி', saving:'சேமிக்கிறது…', testCall:'இப்போது சோதனை அழைப்பு', yourReminders:'உங்கள் நினைவூட்டல்கள்', emptyReminders:'நினைவூட்டல்கள் எதுவும் சேமிக்கப்படவில்லை.', dailyAt:'தினமும்', pauseReminder:'நிறுத்து', resumeReminder:'மீண்டும் தொடங்கு', deleteReminder:'நீக்கு', visualPreview:'அழைப்பு முன்னோட்டம்', callPreviewText:'தேர்ந்த மொழி மற்றும் நினைவூட்டல் விவரங்களை அழைப்பில் பயன்படுத்தும்.', gotIt:'சரி', optInSave:'சேமிக்கும் முன் அழைப்பிற்கு ஒப்புதல் அளிக்கவும்.', reminderSaved:'நினைவூட்டல் சேமிக்கப்பட்டது. தேர்ந்த நேரத்தில் அழைப்பு வரும்.', reminderSavedSetup:'சேமிக்கப்பட்டது. அழைப்புகளைத் தொடங்க Indus அமைப்பை முடிக்கவும்.', optInTest:'சோதனை அழைப்பிற்கு ஒப்புதல் அளிக்கவும்.', confirmCall:'இந்த எண்ணிற்கு இப்போது அழைக்கவா:', callStarted:'அழைப்பு தொடங்கியது. முயற்சி ID:', requestFailed:'கோரிக்கையை முடிக்க முடியவில்லை.', mon:'திங்கள்', tue:'செவ்வாய்', wed:'புதன்', thu:'வியாழன்', fri:'வெள்ளி', sat:'சனி', sun:'ஞாயிறு', push:'புஷ்', pull:'புல்', legs:'கால்', rest:'ஓய்வு', upperLower:'மேல் / கீழ்', fullBody:'முழு உடல்', sixDay:'6 நாட்கள் · வலிமை', fourDay:'4 நாட்கள் · சமநிலை', threeDay:'3 நாட்கள் · பொது உடற்பயிற்சி' },
  'te-IN': { home:'హోమ్', workouts:'వ్యాయామాలు', plan:'ప్రణాళిక', voice:'వాయిస్ ఏజెంట్', notifications:'నోటిఫికేషన్లు', greeting:'శుభ సాయంత్రం, త్రిషిత్', train:'ఈరోజు సాధన చేద్దాం.', consistencyLine:'చిన్న, స్థిరమైన ప్రయత్నం మిమ్మల్ని బలంగా చేస్తుంది.', streak:'వరుస రోజులు', thisWeek:'ఈ వారం', totalTime:'మొత్తం సమయం', todayWorkout:'ఈరోజు వ్యాయామం', viewPlan:'ప్రణాళిక చూడండి', rudraAgent:'రుద్ర ఏజెంట్', fitnessCompanion:'మీ AI ఫిట్‌నెస్ సహచరుడు', voicePromo:'మీ భాషలో కాల్స్, గుర్తుచూపులు, వ్యక్తిగత కోచింగ్.', setVoice:'వాయిస్ ఏజెంట్ ఏర్పాటు', progress:'మీ పురోగతి', vsLastWeek:'గత వారంతో పోలిస్తే', volume:'మొత్తం బరువు', totalReps:'మొత్తం రెప్స్', time:'సమయం', tracker:'నిరంతరత ట్రాకర్', lastFourWeeks:'గత 4 వారాల వ్యాయామ వివరాలు.', thisMonth:'ఈ నెల', consistency:'నిరంతరత', trainTrack:'సాధన. నమోదు. పురోగతి.', logExercises:'వ్యాయామాలు, సెట్లు, బరువులు నమోదు చేయండి.', edit:'సవరించు', exercise:'వ్యాయామం', set:'సెట్', weight:'బరువు (కిలో)', reps:'రెప్స్', done:'పూర్తి', addExercise:'వ్యాయామం జోడించు', exercises:'వ్యాయామాలు', startTimer:'టైమర్ ప్రారంభించు', pauseTimer:'టైమర్ ఆపు', trainingPlan:'మీ శిక్షణ ప్రణాళిక.', planIntro:'మీకు సరిపోయే ప్రణాళికను రూపొందించి కొనసాగండి.', weeklyPlan:'వారపు ప్రణాళిక', splitIntro:'మీ ప్రస్తుత శిక్షణ షెడ్యూల్.', editPlan:'ప్రణాళిక సవరించు', editDay:'రోజు సవరించు', templates:'ప్రణాళిక నమూనాలు', templatesIntro:'సిద్ధంగా ఉన్న శిక్షణ ప్రణాళికలను ఎంచుకోండి.', current:'ప్రస్తుతం', buildPlan:'మీ ప్రణాళిక రూపొందించు', buildPlanIntro:'రోజులు ఎంచుకుని వ్యాయామాలు జోడించండి.', recover:'విశ్రాంతి తీసుకుని వచ్చే వారానికి సిద్ధం అవ్వండి.', trainIntention:'శ్రద్ధగా, సరైన విధానంలో సాధన చేయండి.', restDay:'విశ్రాంతి రోజు.', restIsPlan:'విశ్రాంతి కూడా ప్రణాళికలో భాగం.', outbound:'అవుట్‌బౌండ్ వాయిస్ ఏజెంట్', voiceTitle:'మీ ఫిట్‌నెస్ ఏజెంట్‌ను రూపొందించండి.', voiceIntro:'మీ కాల్ షెడ్యూల్‌ను వ్యక్తిగతంగా ఏర్పాటు చేయండి.', phoneReminders:'ఫోన్ గుర్తుచూపులు', routine:'కాల్ షెడ్యూల్ ఏర్పాటు చేయండి', routineIntro:'నంబర్, సమయం ఎంచుకోండి. మీ అనుమతి తర్వాతే కాల్ వస్తుంది.', callingReady:'కాల్‌కు సిద్ధం', indusSetup:'Indus సెటప్ అవసరం', serviceOffline:'గుర్తుచూపుల సేవ ఆఫ్‌లైన్', finishSetup:'Indus కాల్ సెటప్ పూర్తి చేయండి', startService:'ముందుగా గుర్తుచూపుల సేవ ప్రారంభించండి', indusSetupHelp:'Indus లో ఏజెంట్, ఫోన్ కనెక్షన్ ఏర్పాటు చేసి అవసరమైన IDలను జోడించండి.', localSetupHelp:'Vite పక్కన Python గుర్తుచూపుల API నడపండి. వివరాలకు సెటప్ గైడ్ చూడండి.', setupGuide:'సెటప్ గైడ్', phoneNumber:'ఫోన్ నంబర్', reminder:'గుర్తుచూపు', gymSession:'జిమ్ సెషన్', proteinHabit:'ప్రోటీన్ / పోషణ', callTime:'కాల్ సమయం', timezone:'సమయ ప్రాంతం', preferredLanguage:'కాల్ భాష', consent:'ఎంచుకున్న సమయంలో Rudra ఈ నంబర్‌కు కాల్ చేయడానికి నేను అంగీకరిస్తున్నాను. ఎప్పుడైనా ఆపవచ్చు లేదా తొలగించవచ్చు.', saveReminder:'రోజువారీ గుర్తుచూపు సేవ్ చేయండి', saving:'సేవ్ అవుతోంది…', testCall:'ఇప్పుడే టెస్ట్ కాల్', yourReminders:'మీ గుర్తుచూపులు', emptyReminders:'గుర్తుచూపులు ఏవీ సేవ్ కాలేదు.', dailyAt:'రోజూ', pauseReminder:'ఆపు', resumeReminder:'మళ్లీ ప్రారంభించు', deleteReminder:'తొలగించు', visualPreview:'కాల్ ప్రివ్యూ', callPreviewText:'కాల్‌లో మీరు ఎంచుకున్న భాష, గుర్తుచూపు వివరాలు ఉపయోగిస్తాం.', gotIt:'సరే', optInSave:'సేవ్ చేయడానికి ముందు కాల్‌కు అనుమతి ఇవ్వండి.', reminderSaved:'గుర్తుచూపు సేవ్ అయింది. ఎంచుకున్న సమయంలో కాల్ వస్తుంది.', reminderSavedSetup:'సేవ్ అయింది. కాల్స్ ప్రారంభించడానికి Indus సెటప్ పూర్తి చేయండి.', optInTest:'టెస్ట్ కాల్‌కు ముందు అనుమతి ఇవ్వండి.', confirmCall:'ఈ నంబర్‌కు ఇప్పుడే కాల్ చేయాలా:', callStarted:'కాల్ ప్రారంభమైంది. ప్రయత్నం ID:', requestFailed:'అభ్యర్థన పూర్తి కాలేదు.', mon:'సోమ', tue:'మంగళ', wed:'బుధ', thu:'గురు', fri:'శుక్ర', sat:'శని', sun:'ఆది', push:'పుష్', pull:'పుల్', legs:'కాళ్లు', rest:'విశ్రాంతి', upperLower:'పై / కింది', fullBody:'పూర్తి శరీరం', sixDay:'6 రోజులు · బలం', fourDay:'4 రోజులు · సమతుల్యం', threeDay:'3 రోజులు · సాధారణ ఫిట్‌నెస్' },
  'bn-IN': { home:'হোম', workouts:'ব্যায়াম', plan:'পরিকল্পনা', voice:'ভয়েস এজেন্ট', notifications:'বিজ্ঞপ্তি', greeting:'শুভ সন্ধ্যা, ত্রিশিত', train:'আজ অনুশীলন করি।', consistencyLine:'নিয়মিত ছোট চেষ্টা আপনাকে শক্তিশালী করে।', streak:'ধারাবাহিক দিন', thisWeek:'এই সপ্তাহ', totalTime:'মোট সময়', todayWorkout:'আজকের ব্যায়াম', viewPlan:'পরিকল্পনা দেখুন', rudraAgent:'রুদ্র এজেন্ট', fitnessCompanion:'আপনার AI ফিটনেস সঙ্গী', voicePromo:'আপনার ভাষায় কল, রিমাইন্ডার ও ব্যক্তিগত কোচিং।', setVoice:'ভয়েস এজেন্ট সেট করুন', progress:'আপনার অগ্রগতি', vsLastWeek:'গত সপ্তাহের তুলনায়', volume:'মোট ওজন', totalReps:'মোট রেপ', time:'সময়', tracker:'নিয়মিততা ট্র্যাকার', lastFourWeeks:'গত ৪ সপ্তাহের ব্যায়ামের তথ্য।', thisMonth:'এই মাস', consistency:'নিয়মিততা', trainTrack:'অনুশীলন। ট্র্যাক। অগ্রগতি।', logExercises:'ব্যায়াম, সেট ও ওজন লিখে রাখুন।', edit:'সম্পাদনা', exercise:'ব্যায়াম', set:'সেট', weight:'ওজন (কেজি)', reps:'রেপ', done:'সম্পন্ন', addExercise:'ব্যায়াম যোগ করুন', exercises:'ব্যায়াম', startTimer:'টাইমার শুরু', pauseTimer:'টাইমার থামান', trainingPlan:'আপনার প্রশিক্ষণ পরিকল্পনা।', planIntro:'নিজের উপযোগী পরিকল্পনা তৈরি করে নিয়মিত থাকুন।', weeklyPlan:'সাপ্তাহিক পরিকল্পনা', splitIntro:'আপনার বর্তমান প্রশিক্ষণ সূচি।', editPlan:'পরিকল্পনা সম্পাদনা', editDay:'দিন সম্পাদনা', templates:'পরিকল্পনার নমুনা', templatesIntro:'তৈরি প্রশিক্ষণ পরিকল্পনা বেছে নিন।', current:'বর্তমান', buildPlan:'নিজের পরিকল্পনা তৈরি করুন', buildPlanIntro:'দিন ঠিক করে ব্যায়াম যোগ করুন।', recover:'বিশ্রাম নিয়ে পরের সপ্তাহের জন্য প্রস্তুত হন।', trainIntention:'মনোযোগ দিয়ে সঠিকভাবে অনুশীলন করুন।', restDay:'বিশ্রামের দিন।', restIsPlan:'বিশ্রামও পরিকল্পনার অংশ।', outbound:'আউটবাউন্ড ভয়েস এজেন্ট', voiceTitle:'আপনার ফিটনেস এজেন্ট তৈরি করুন।', voiceIntro:'নিজের কলের সময়সূচি তৈরি করুন।', phoneReminders:'ফোন রিমাইন্ডার', routine:'কলের সময়সূচি সেট করুন', routineIntro:'নম্বর ও সময় বেছে নিন। অনুমতি ছাড়া কল হবে না।', callingReady:'কল প্রস্তুত', indusSetup:'Indus সেটআপ বাকি', serviceOffline:'রিমাইন্ডার পরিষেবা অফলাইন', finishSetup:'Indus কল সেটআপ সম্পূর্ণ করুন', startService:'আগে রিমাইন্ডার পরিষেবা চালু করুন', indusSetupHelp:'Indus-এ এজেন্ট ও ফোন সংযোগ সেট করে প্রয়োজনীয় ID যোগ করুন।', localSetupHelp:'Vite-এর পাশে Python রিমাইন্ডার API চালান। বিস্তারিত সেটআপ গাইডে আছে।', setupGuide:'সেটআপ গাইড', phoneNumber:'ফোন নম্বর', reminder:'রিমাইন্ডার', gymSession:'জিম সেশন', proteinHabit:'প্রোটিন / পুষ্টি', callTime:'কলের সময়', timezone:'সময় অঞ্চল', preferredLanguage:'কলের ভাষা', consent:'নির্বাচিত সময়ে Rudra এই নম্বরে কল করতে পারে—আমি সম্মতি দিচ্ছি। চাইলে বিরতি বা মুছতে পারি।', saveReminder:'দৈনিক রিমাইন্ডার সংরক্ষণ', saving:'সংরক্ষণ হচ্ছে…', testCall:'এখন টেস্ট কল করুন', yourReminders:'আপনার রিমাইন্ডার', emptyReminders:'কোনো রিমাইন্ডার সংরক্ষিত নেই।', dailyAt:'প্রতিদিন', pauseReminder:'বিরতি দিন', resumeReminder:'আবার চালু করুন', deleteReminder:'মুছুন', visualPreview:'কল প্রিভিউ', callPreviewText:'কলের জন্য নির্বাচিত ভাষা ও রিমাইন্ডারের তথ্য ব্যবহার হবে।', gotIt:'বুঝেছি', optInSave:'রিমাইন্ডার সংরক্ষণের আগে কলের অনুমতি দিন।', reminderSaved:'রিমাইন্ডার সংরক্ষিত। নির্বাচিত সময়ে কল হবে।', reminderSavedSetup:'সংরক্ষিত হয়েছে। কল চালুর আগে Indus সেটআপ সম্পূর্ণ করুন।', optInTest:'টেস্ট কলের আগে সম্মতি দিন।', confirmCall:'এই নম্বরে এখন কল করবেন:', callStarted:'কল শুরু হয়েছে। চেষ্টা ID:', requestFailed:'অনুরোধ সম্পূর্ণ করা যায়নি।', mon:'সোম', tue:'মঙ্গল', wed:'বুধ', thu:'বৃহঃ', fri:'শুক্র', sat:'শনি', sun:'রবি', push:'পুশ', pull:'পুল', legs:'লেগস', rest:'বিশ্রাম', upperLower:'আপার / লোয়ার', fullBody:'ফুল বডি', sixDay:'৬ দিন · শক্তি', fourDay:'৪ দিন · ভারসাম্য', threeDay:'৩ দিন · সাধারণ ফিটনেস' },
  'mr-IN': { home:'मुख्यपृष्ठ', workouts:'व्यायाम', plan:'योजना', voice:'व्हॉइस एजंट', notifications:'सूचना', greeting:'शुभ संध्याकाळ, त्रिशित', train:'आज सराव करूया.', consistencyLine:'छोटा, नियमित प्रयत्न तुम्हाला मजबूत करतो.', streak:'सलग दिवस', thisWeek:'हा आठवडा', totalTime:'एकूण वेळ', todayWorkout:'आजचा व्यायाम', viewPlan:'योजना पहा', rudraAgent:'रुद्र एजंट', fitnessCompanion:'तुमचा AI फिटनेस साथी', voicePromo:'तुमच्या भाषेत कॉल, स्मरणपत्रे आणि वैयक्तिक मार्गदर्शन.', setVoice:'व्हॉइस एजंट सेट करा', progress:'तुमची प्रगती', vsLastWeek:'मागील आठवड्याच्या तुलनेत', volume:'एकूण वजन', totalReps:'एकूण रेप्स', time:'वेळ', tracker:'सातत्य ट्रॅकर', lastFourWeeks:'मागील ४ आठवड्यांतील व्यायाम.', thisMonth:'हा महिना', consistency:'सातत्य', trainTrack:'सराव. नोंद. प्रगती.', logExercises:'व्यायाम, सेट आणि वजन नोंदवा.', edit:'बदला', exercise:'व्यायाम', set:'सेट', weight:'वजन (किलो)', reps:'रेप्स', done:'पूर्ण', addExercise:'व्यायाम जोडा', exercises:'व्यायाम', startTimer:'टायमर सुरू करा', pauseTimer:'टायमर थांबवा', trainingPlan:'तुमची प्रशिक्षण योजना.', planIntro:'तुमच्यासाठी योग्य योजना तयार करून सातत्य ठेवा.', weeklyPlan:'आठवड्याची योजना', splitIntro:'तुमचे सध्याचे प्रशिक्षण वेळापत्रक.', editPlan:'योजना बदला', editDay:'दिवस बदला', templates:'योजना नमुने', templatesIntro:'तयार प्रशिक्षण योजना निवडा किंवा बदला.', current:'सध्याची', buildPlan:'स्वतःची योजना तयार करा', buildPlanIntro:'दिवस ठरवा आणि व्यायाम जोडा.', recover:'विश्रांती घ्या आणि पुढील आठवड्यासाठी तयार व्हा.', trainIntention:'लक्षपूर्वक योग्य पद्धतीने सराव करा.', restDay:'विश्रांतीचा दिवस.', restIsPlan:'विश्रांतीही योजनेचा भाग आहे.', outbound:'आउटबाउंड व्हॉइस एजंट', voiceTitle:'तुमचा फिटनेस एजंट तयार करा.', voiceIntro:'वैयक्तिक कॉल वेळापत्रक तयार करा.', phoneReminders:'फोन स्मरणपत्रे', routine:'कॉल वेळापत्रक सेट करा', routineIntro:'नंबर आणि वेळ निवडा. तुमच्या संमतीनंतरच कॉल होईल.', callingReady:'कॉलसाठी तयार', indusSetup:'Indus सेटअप बाकी', serviceOffline:'स्मरणपत्र सेवा ऑफलाइन', finishSetup:'Indus कॉल सेटअप पूर्ण करा', startService:'आधी स्मरणपत्र सेवा सुरू करा', indusSetupHelp:'Indus मध्ये एजंट आणि फोन कनेक्शन सेट करून आवश्यक ID जोडा.', localSetupHelp:'Vite सोबत Python स्मरणपत्र API चालवा. तपशील सेटअप मार्गदर्शिकेत आहेत.', setupGuide:'सेटअप मार्गदर्शिका', phoneNumber:'फोन नंबर', reminder:'स्मरणपत्र', gymSession:'जिम सत्र', proteinHabit:'प्रथिने / पोषण', callTime:'कॉलची वेळ', timezone:'वेळ क्षेत्र', preferredLanguage:'कॉलची भाषा', consent:'निवडलेल्या वेळी Rudra या नंबरवर कॉल करू शकतो यास माझी संमती आहे. मी कधीही थांबवू किंवा हटवू शकतो.', saveReminder:'दररोजचे स्मरणपत्र जतन करा', saving:'जतन होत आहे…', testCall:'आता चाचणी कॉल करा', yourReminders:'तुमची स्मरणपत्रे', emptyReminders:'स्मरणपत्रे जतन केलेली नाहीत.', dailyAt:'दररोज', pauseReminder:'थांबवा', resumeReminder:'पुन्हा सुरू करा', deleteReminder:'हटवा', visualPreview:'कॉल पूर्वदृश्य', callPreviewText:'कॉलमध्ये निवडलेली भाषा आणि स्मरणपत्र तपशील वापरले जातील.', gotIt:'ठीक आहे', optInSave:'स्मरणपत्र जतन करण्यापूर्वी कॉलला संमती द्या.', reminderSaved:'स्मरणपत्र जतन झाले. निवडलेल्या वेळी कॉल होईल.', reminderSavedSetup:'जतन झाले. कॉल सुरू करण्यासाठी Indus सेटअप पूर्ण करा.', optInTest:'चाचणी कॉलपूर्वी संमती द्या.', confirmCall:'या नंबरवर आत्ताच कॉल करायचा का:', callStarted:'कॉल सुरू झाला. प्रयत्न ID:', requestFailed:'विनंती पूर्ण झाली नाही.', mon:'सोम', tue:'मंगळ', wed:'बुध', thu:'गुरु', fri:'शुक्र', sat:'शनि', sun:'रवि', push:'पुश', pull:'पुल', legs:'लेग्स', rest:'विश्रांती', upperLower:'अप्पर / लोअर', fullBody:'फुल बॉडी', sixDay:'६ दिवस · ताकद', fourDay:'४ दिवस · संतुलित', threeDay:'३ दिवस · सामान्य फिटनेस' },
  'gu-IN': { home:'હોમ', workouts:'કસરત', plan:'યોજના', voice:'વૉઇસ એજન્ટ', notifications:'સૂચનાઓ', greeting:'શુભ સાંજ, ત્રિશિત', train:'આજે તાલીમ કરીએ.', consistencyLine:'નાનો, નિયમિત પ્રયત્ન તમને મજબૂત બનાવે છે.', streak:'સતત દિવસો', thisWeek:'આ અઠવાડિયે', totalTime:'કુલ સમય', todayWorkout:'આજની કસરત', viewPlan:'યોજના જુઓ', rudraAgent:'રુદ્ર એજન્ટ', fitnessCompanion:'તમારો AI ફિટનેસ સાથી', voicePromo:'તમારી ભાષામાં કૉલ, યાદ અપાવણીઓ અને વ્યક્તિગત કોચિંગ.', setVoice:'વૉઇસ એજન્ટ સેટ કરો', progress:'તમારી પ્રગતિ', vsLastWeek:'ગયા અઠવાડિયા કરતાં', volume:'કુલ વજન', totalReps:'કુલ રેપ્સ', time:'સમય', tracker:'સાતત્ય ટ્રેકર', lastFourWeeks:'છેલ્લા ૪ અઠવાડિયાની કસરત પ્રવૃત્તિ.', thisMonth:'આ મહિને', consistency:'સાતત્ય', trainTrack:'તાલીમ. નોંધ. પ્રગતિ.', logExercises:'કસરત, સેટ અને વજન નોંધો.', edit:'ફેરફાર', exercise:'કસરત', set:'સેટ', weight:'વજન (કિગ્રા)', reps:'રેપ્સ', done:'પૂર્ણ', addExercise:'કસરત ઉમેરો', exercises:'કસરતો', startTimer:'ટાઈમર શરૂ કરો', pauseTimer:'ટાઈમર રોકો', trainingPlan:'તમારી તાલીમ યોજના.', planIntro:'તમને અનુકૂળ યોજના બનાવીને નિયમિત રહો.', weeklyPlan:'સાપ્તાહિક યોજના', splitIntro:'તમારું વર્તમાન તાલીમ સમયપત્રક.', editPlan:'યોજના બદલો', editDay:'દિવસ બદલો', templates:'યોજના નમૂનાઓ', templatesIntro:'તૈયાર તાલીમ યોજનાઓ પસંદ કરો અથવા બદલો.', current:'વર્તમાન', buildPlan:'તમારી યોજના બનાવો', buildPlanIntro:'દિવસ પસંદ કરીને કસરતો ઉમેરો.', recover:'આરામ કરો અને આવતા અઠવાડિયા માટે તૈયાર થાઓ.', trainIntention:'ધ્યાનથી યોગ્ય રીતે તાલીમ કરો.', restDay:'આરામનો દિવસ.', restIsPlan:'આરામ પણ યોજનાનો ભાગ છે.', outbound:'આઉટબાઉન્ડ વૉઇસ એજન્ટ', voiceTitle:'તમારો ફિટનેસ એજન્ટ બનાવો.', voiceIntro:'તમારું વ્યક્તિગત કૉલ સમયપત્રક બનાવો.', phoneReminders:'ફોન યાદ અપાવણીઓ', routine:'કૉલ સમયપત્રક સેટ કરો', routineIntro:'નંબર અને સમય પસંદ કરો. તમારી સંમતિ પછી જ કૉલ થશે.', callingReady:'કૉલ તૈયાર', indusSetup:'Indus સેટઅપ જરૂરી', serviceOffline:'યાદ અપાવવાની સેવા ઑફલાઇન', finishSetup:'Indus કૉલ સેટઅપ પૂર્ણ કરો', startService:'પહેલાં યાદ અપાવવાની સેવા શરૂ કરો', indusSetupHelp:'Indus માં એજન્ટ અને ફોન કનેક્શન સેટ કરીને જરૂરી ID ઉમેરો.', localSetupHelp:'Vite સાથે Python રિમાઇન્ડર API ચલાવો. વિગતો માટે સેટઅપ માર્ગદર્શિકા જુઓ.', setupGuide:'સેટઅપ માર્ગદર્શિકા', phoneNumber:'ફોન નંબર', reminder:'યાદ અપાવો', gymSession:'જિમ સત્ર', proteinHabit:'પ્રોટીન / પોષણ', callTime:'કૉલનો સમય', timezone:'સમય ક્ષેત્ર', preferredLanguage:'કૉલની ભાષા', consent:'પસંદ કરેલા સમયે Rudra આ નંબર પર કૉલ કરી શકે તે માટે હું સંમત છું. હું ક્યારે પણ રોકી અથવા કાઢી શકું છું.', saveReminder:'દૈનિક યાદ અપાવવું સાચવો', saving:'સાચવી રહ્યું છે…', testCall:'હમણાં ટેસ્ટ કૉલ કરો', yourReminders:'તમારી યાદ અપાવણીઓ', emptyReminders:'હજી કોઈ યાદ અપાવણી સાચવેલી નથી.', dailyAt:'દરરોજ', pauseReminder:'રોકો', resumeReminder:'ફરી શરૂ કરો', deleteReminder:'કાઢી નાખો', visualPreview:'કૉલ પૂર્વાવલોકન', callPreviewText:'કૉલમાં પસંદ કરેલી ભાષા અને યાદ અપાવવાની વિગતો વપરાશે.', gotIt:'બરાબર', optInSave:'સાચવતા પહેલાં કૉલ માટે સંમતિ આપો.', reminderSaved:'યાદ અપાવણી સાચવાઈ. પસંદ કરેલા સમયે કૉલ આવશે.', reminderSavedSetup:'સાચવાયું. કૉલ શરૂ કરવા Indus સેટઅપ પૂર્ણ કરો.', optInTest:'ટેસ્ટ કૉલ પહેલાં સંમતિ આપો.', confirmCall:'આ નંબર પર અત્યારે કૉલ કરવો છે:', callStarted:'કૉલ શરૂ થયો. પ્રયાસ ID:', requestFailed:'વિનંતી પૂર્ણ થઈ શકી નથી.', mon:'સોમ', tue:'મંગળ', wed:'બુધ', thu:'ગુરુ', fri:'શુક્ર', sat:'શનિ', sun:'રવિ', push:'પુશ', pull:'પુલ', legs:'લેગ્સ', rest:'આરામ', upperLower:'અપર / લોઅર', fullBody:'ફુલ બોડી', sixDay:'૬ દિવસ · શક્તિ', fourDay:'૪ દિવસ · સંતુલિત', threeDay:'૩ દિવસ · સામાન્ય ફિટનેસ' },
  'kn-IN': { home:'ಮುಖಪುಟ', workouts:'ವ್ಯಾಯಾಮ', plan:'ಯೋಜನೆ', voice:'ಧ್ವನಿ ಏಜೆಂಟ್', notifications:'ಅಧಿಸೂಚನೆಗಳು', greeting:'ಶುಭ ಸಂಜೆ, ತ್ರಿಶಿತ್', train:'ಇಂದು ತರಬೇತಿ ಮಾಡೋಣ.', consistencyLine:'ಚಿಕ್ಕ ನಿರಂತರ ಪ್ರಯತ್ನ ನಿಮ್ಮನ್ನು ಬಲಿಷ್ಠಗೊಳಿಸುತ್ತದೆ.', streak:'ಸತತ ದಿನಗಳು', thisWeek:'ಈ ವಾರ', totalTime:'ಒಟ್ಟು ಸಮಯ', todayWorkout:'ಇಂದಿನ ವ್ಯಾಯಾಮ', viewPlan:'ಯೋಜನೆ ನೋಡಿ', rudraAgent:'ರುದ್ರ ಏಜೆಂಟ್', fitnessCompanion:'ನಿಮ್ಮ AI ಫಿಟ್‌ನೆಸ್ ಸಂಗಾತಿ', voicePromo:'ನಿಮ್ಮ ಭಾಷೆಯಲ್ಲಿ ಕರೆಗಳು, ನೆನಪಿಗಳು ಮತ್ತು ವೈಯಕ್ತಿಕ ತರಬೇತಿ.', setVoice:'ಧ್ವನಿ ಏಜೆಂಟ್ ಹೊಂದಿಸಿ', progress:'ನಿಮ್ಮ ಪ್ರಗತಿ', vsLastWeek:'ಕಳೆದ ವಾರಕ್ಕಿಂತ', volume:'ಒಟ್ಟು ತೂಕ', totalReps:'ಒಟ್ಟು ರೆಪ್ಸ್', time:'ಸಮಯ', tracker:'ನಿರಂತರತೆ ಟ್ರ್ಯಾಕರ್', lastFourWeeks:'ಕಳೆದ 4 ವಾರಗಳ ವ್ಯಾಯಾಮ ಚಟುವಟಿಕೆ.', thisMonth:'ಈ ತಿಂಗಳು', consistency:'ನಿರಂತರತೆ', trainTrack:'ತರಬೇತಿ. ದಾಖಲಿಸಿ. ಮುನ್ನಡೆಯಿರಿ.', logExercises:'ವ್ಯಾಯಾಮ, ಸೆಟ್ ಮತ್ತು ತೂಕ ದಾಖಲಿಸಿ.', edit:'ತಿದ್ದು', exercise:'ವ್ಯಾಯಾಮ', set:'ಸೆಟ್', weight:'ತೂಕ (ಕೆಜಿ)', reps:'ರೆಪ್ಸ್', done:'ಪೂರ್ಣ', addExercise:'ವ್ಯಾಯಾಮ ಸೇರಿಸಿ', exercises:'ವ್ಯಾಯಾಮಗಳು', startTimer:'ಟೈಮರ್ ಪ್ರಾರಂಭಿಸಿ', pauseTimer:'ಟೈಮರ್ ನಿಲ್ಲಿಸಿ', trainingPlan:'ನಿಮ್ಮ ತರಬೇತಿ ಯೋಜನೆ.', planIntro:'ನಿಮಗೆ ಸರಿಹೊಂದುವ ಯೋಜನೆ ರೂಪಿಸಿ ನಿರಂತರವಾಗಿರಿ.', weeklyPlan:'ವಾರದ ಯೋಜನೆ', splitIntro:'ನಿಮ್ಮ ಪ್ರಸ್ತುತ ತರಬೇತಿ ವೇಳಾಪಟ್ಟಿ.', editPlan:'ಯೋಜನೆ ತಿದ್ದು', editDay:'ದಿನ ತಿದ್ದು', templates:'ಯೋಜನೆ ಮಾದರಿಗಳು', templatesIntro:'ಸಿದ್ಧ ತರಬೇತಿ ಯೋಜನೆಗಳನ್ನು ಆಯ್ಕೆಮಾಡಿ.', current:'ಪ್ರಸ್ತುತ', buildPlan:'ನಿಮ್ಮ ಯೋಜನೆ ರೂಪಿಸಿ', buildPlanIntro:'ದಿನ ಆಯ್ಕೆಮಾಡಿ ವ್ಯಾಯಾಮ ಸೇರಿಸಿ.', recover:'ವಿಶ್ರಾಂತಿ ಪಡೆದು ಮುಂದಿನ ವಾರಕ್ಕೆ ಸಿದ್ಧರಾಗಿ.', trainIntention:'ಗಮನದಿಂದ ಸರಿಯಾದ ರೀತಿಯಲ್ಲಿ ತರಬೇತಿ ಮಾಡಿ.', restDay:'ವಿಶ್ರಾಂತಿ ದಿನ.', restIsPlan:'ವಿಶ್ರಾಂತಿಯೂ ಯೋಜನೆಯ ಭಾಗ.', outbound:'ಹೊರಹೋಗುವ ಧ್ವನಿ ಏಜೆಂಟ್', voiceTitle:'ನಿಮ್ಮ ಫಿಟ್‌ನೆಸ್ ಏಜೆಂಟ್ ರೂಪಿಸಿ.', voiceIntro:'ನಿಮ್ಮ ವೈಯಕ್ತಿಕ ಕರೆ ವೇಳಾಪಟ್ಟಿ ರೂಪಿಸಿ.', phoneReminders:'ಫೋನ್ ನೆನಪಿಗಳು', routine:'ಕರೆ ವೇಳಾಪಟ್ಟಿ ಹೊಂದಿಸಿ', routineIntro:'ಸಂಖ್ಯೆ ಮತ್ತು ಸಮಯ ಆಯ್ಕೆಮಾಡಿ. ಅನುಮತಿಯ ನಂತರವೇ ಕರೆ ಬರುತ್ತದೆ.', callingReady:'ಕರೆಗೆ ಸಿದ್ಧ', indusSetup:'Indus ಸೆಟಪ್ ಅಗತ್ಯ', serviceOffline:'ನೆನಪಿನ ಸೇವೆ ಆಫ್‌ಲೈನ್', finishSetup:'Indus ಕರೆ ಸೆಟಪ್ ಪೂರ್ಣಗೊಳಿಸಿ', startService:'ಮೊದಲು ನೆನಪಿನ ಸೇವೆ ಪ್ರಾರಂಭಿಸಿ', indusSetupHelp:'Indus ನಲ್ಲಿ ಏಜೆಂಟ್ ಮತ್ತು ಫೋನ್ ಸಂಪರ್ಕ ಹೊಂದಿಸಿ ಅಗತ್ಯ ID ಸೇರಿಸಿ.', localSetupHelp:'Vite ಜೊತೆ Python ನೆನಪಿನ API ನಡೆಸಿ. ವಿವರಕ್ಕೆ ಸೆಟಪ್ ಮಾರ್ಗದರ್ಶಿ ನೋಡಿ.', setupGuide:'ಸೆಟಪ್ ಮಾರ್ಗದರ್ಶಿ', phoneNumber:'ಫೋನ್ ಸಂಖ್ಯೆ', reminder:'ನೆನಪು', gymSession:'ಜಿಮ್ ಅವಧಿ', proteinHabit:'ಪ್ರೋಟೀನ್ / ಪೋಷಣೆ', callTime:'ಕರೆ ಸಮಯ', timezone:'ಸಮಯ ವಲಯ', preferredLanguage:'ಕರೆ ಭಾಷೆ', consent:'ಆಯ್ಕೆ ಮಾಡಿದ ಸಮಯದಲ್ಲಿ Rudra ಈ ಸಂಖ್ಯೆಗೆ ಕರೆಮಾಡಲು ನಾನು ಒಪ್ಪುತ್ತೇನೆ. ಯಾವಾಗ ಬೇಕಾದರೂ ನಿಲ್ಲಿಸಬಹುದು ಅಥವಾ ಅಳಿಸಬಹುದು.', saveReminder:'ದೈನಂದಿನ ನೆನಪು ಉಳಿಸಿ', saving:'ಉಳಿಸಲಾಗುತ್ತಿದೆ…', testCall:'ಈಗ ಪರೀಕ್ಷಾ ಕರೆ', yourReminders:'ನಿಮ್ಮ ನೆನಪಿಗಳು', emptyReminders:'ಯಾವುದೇ ನೆನಪು ಉಳಿಸಿಲ್ಲ.', dailyAt:'ಪ್ರತಿದಿನ', pauseReminder:'ನಿಲ್ಲಿಸಿ', resumeReminder:'ಮತ್ತೆ ಪ್ರಾರಂಭಿಸಿ', deleteReminder:'ಅಳಿಸಿ', visualPreview:'ಕರೆ ಪೂರ್ವವೀಕ್ಷಣೆ', callPreviewText:'ಕರೆಗಾಗಿ ಆಯ್ಕೆ ಮಾಡಿದ ಭಾಷೆ ಮತ್ತು ನೆನಪಿನ ವಿವರ ಬಳಸಲಾಗುತ್ತದೆ.', gotIt:'ಸರಿ', optInSave:'ಉಳಿಸುವ ಮೊದಲು ಕರೆ ಅನುಮತಿ ನೀಡಿ.', reminderSaved:'ನೆನಪು ಉಳಿಸಲಾಗಿದೆ. ಆಯ್ಕೆ ಮಾಡಿದ ಸಮಯದಲ್ಲಿ ಕರೆ ಬರುತ್ತದೆ.', reminderSavedSetup:'ಉಳಿಸಲಾಗಿದೆ. ಕರೆ ಪ್ರಾರಂಭಿಸಲು Indus ಸೆಟಪ್ ಪೂರ್ಣಗೊಳಿಸಿ.', optInTest:'ಪರೀಕ್ಷಾ ಕರೆಗೂ ಮೊದಲು ಅನುಮತಿ ನೀಡಿ.', confirmCall:'ಈ ಸಂಖ್ಯೆಗೆ ಈಗ ಕರೆ ಮಾಡಬೇಕೇ:', callStarted:'ಕರೆ ಪ್ರಾರಂಭವಾಗಿದೆ. ಪ್ರಯತ್ನ ID:', requestFailed:'ವಿನಂತಿ ಪೂರ್ಣಗೊಳಿಸಲಾಗಲಿಲ್ಲ.', mon:'ಸೋಮ', tue:'ಮಂಗಳ', wed:'ಬುಧ', thu:'ಗುರು', fri:'ಶುಕ್ರ', sat:'ಶನಿ', sun:'ಭಾನು', push:'ಪುಶ್', pull:'ಪುಲ್', legs:'ಕಾಲು', rest:'ವಿಶ್ರಾಂತಿ', upperLower:'ಮೇಲು / ಕೆಳ', fullBody:'ಪೂರ್ಣ ದೇಹ', sixDay:'6 ದಿನ · ಶಕ್ತಿ', fourDay:'4 ದಿನ · ಸಮತೋಲನ', threeDay:'3 ದಿನ · ಸಾಮಾನ್ಯ ಫಿಟ್‌ನೆಸ್' },
  'ml-IN': { home:'ഹോം', workouts:'വ്യായാമം', plan:'പ്ലാൻ', voice:'വോയ്സ് ഏജന്റ്', notifications:'അറിയിപ്പുകൾ', greeting:'ശുഭ സായാഹ്നം, ത്രിഷിത്', train:'ഇന്ന് പരിശീലിക്കാം.', consistencyLine:'ചെറിയ സ്ഥിരമായ ശ്രമം നിങ്ങളെ ശക്തരാക്കും.', streak:'തുടർച്ചയായ ദിവസങ്ങൾ', thisWeek:'ഈ ആഴ്ച', totalTime:'ആകെ സമയം', todayWorkout:'ഇന്നത്തെ വ്യായാമം', viewPlan:'പ്ലാൻ കാണുക', rudraAgent:'രുദ്ര ഏജന്റ്', fitnessCompanion:'നിങ്ങളുടെ AI ഫിറ്റ്നസ് കൂട്ടുകാരൻ', voicePromo:'നിങ്ങളുടെ ഭാഷയിൽ കോളുകളും ഓർമ്മപ്പെടുത്തലുകളും പരിശീലനവും.', setVoice:'വോയ്സ് ഏജന്റ് സജ്ജമാക്കുക', progress:'നിങ്ങളുടെ പുരോഗതി', vsLastWeek:'കഴിഞ്ഞ ആഴ്ചയെക്കാൾ', volume:'ആകെ ഭാരം', totalReps:'ആകെ റെപ്സ്', time:'സമയം', tracker:'സ്ഥിരത ട്രാക്കർ', lastFourWeeks:'കഴിഞ്ഞ 4 ആഴ്ചയിലെ വ്യായാമം.', thisMonth:'ഈ മാസം', consistency:'സ്ഥിരത', trainTrack:'പരിശീലിക്കുക. രേഖപ്പെടുത്തുക. മുന്നേറുക.', logExercises:'വ്യായാമം, സെറ്റ്, ഭാരം രേഖപ്പെടുത്തുക.', edit:'തിരുത്തുക', exercise:'വ്യായാമം', set:'സെറ്റ്', weight:'ഭാരം (കിലോ)', reps:'റെപ്സ്', done:'പൂർത്തിയായി', addExercise:'വ്യായാമം ചേർക്കുക', exercises:'വ്യായാമങ്ങൾ', startTimer:'ടൈമർ ആരംഭിക്കുക', pauseTimer:'ടൈമർ നിർത്തുക', trainingPlan:'നിങ്ങളുടെ പരിശീലന പ്ലാൻ.', planIntro:'നിങ്ങൾക്ക് അനുയോജ്യമായ പ്ലാൻ ഒരുക്കി തുടരുക.', weeklyPlan:'ആഴ്ചയിലെ പ്ലാൻ', splitIntro:'നിങ്ങളുടെ നിലവിലെ പരിശീലനക്രമം.', editPlan:'പ്ലാൻ തിരുത്തുക', editDay:'ദിവസം തിരുത്തുക', templates:'പ്ലാൻ മാതൃകകൾ', templatesIntro:'തയ്യാറായ പരിശീലന പ്ലാനുകൾ തിരഞ്ഞെടുക്കുക.', current:'നിലവിലെ', buildPlan:'നിങ്ങളുടെ പ്ലാൻ ഒരുക്കുക', buildPlanIntro:'ദിവസങ്ങൾ തിരഞ്ഞെടുത്ത് വ്യായാമം ചേർക്കുക.', recover:'വിശ്രമിച്ച് അടുത്ത ആഴ്ചയ്ക്ക് തയ്യാറാകൂ.', trainIntention:'ശ്രദ്ധയോടെ ശരിയായ രീതിയിൽ പരിശീലിക്കുക.', restDay:'വിശ്രമദിവസം.', restIsPlan:'വിശ്രമവും പ്ലാനിന്റെ ഭാഗമാണ്.', outbound:'ഔട്ട്ബൗണ്ട് വോയ്സ് ഏജന്റ്', voiceTitle:'നിങ്ങളുടെ ഫിറ്റ്നസ് ഏജന്റ് രൂപകൽപ്പന ചെയ്യുക.', voiceIntro:'വ്യക്തിഗത കോൾ സമയക്രമം സജ്ജമാക്കുക.', phoneReminders:'ഫോൺ ഓർമ്മപ്പെടുത്തലുകൾ', routine:'കോൾ സമയക്രമം സജ്ജമാക്കുക', routineIntro:'നമ്പറും സമയവും തിരഞ്ഞെടുക്കുക. സമ്മതത്തിന് ശേഷം മാത്രമേ വിളിക്കൂ.', callingReady:'കോൾ തയ്യാറാണ്', indusSetup:'Indus സജ്ജീകരണം വേണം', serviceOffline:'ഓർമ്മപ്പെടുത്തൽ സേവനം ഓഫ്‌ലൈൻ', finishSetup:'Indus കോൾ സജ്ജീകരണം പൂർത്തിയാക്കുക', startService:'ആദ്യം ഓർമ്മപ്പെടുത്തൽ സേവനം ആരംഭിക്കുക', indusSetupHelp:'Indus-ൽ ഏജന്റും ഫോൺ കണക്ഷനും സജ്ജമാക്കി ആവശ്യമായ ID ചേർക്കുക.', localSetupHelp:'Vite-നൊപ്പം Python ഓർമ്മപ്പെടുത്തൽ API പ്രവർത്തിപ്പിക്കുക. വിശദാംശങ്ങൾക്ക് ഗൈഡ് കാണുക.', setupGuide:'സജ്ജീകരണ ഗൈഡ്', phoneNumber:'ഫോൺ നമ്പർ', reminder:'ഓർമ്മപ്പെടുത്തൽ', gymSession:'ജിം സെഷൻ', proteinHabit:'പ്രോട്ടീൻ / പോഷണം', callTime:'കോൾ സമയം', timezone:'സമയ മേഖല', preferredLanguage:'കോൾ ഭാഷ', consent:'തിരഞ്ഞെടുത്ത സമയത്ത് Rudra ഈ നമ്പറിലേക്ക് വിളിക്കാൻ ഞാൻ സമ്മതിക്കുന്നു. എപ്പോൾ വേണമെങ്കിലും നിർത്തുകയോ നീക്കുകയോ ചെയ്യാം.', saveReminder:'ദിവസേനയുള്ള ഓർമ്മപ്പെടുത്തൽ സേവ് ചെയ്യുക', saving:'സേവ് ചെയ്യുന്നു…', testCall:'ഇപ്പോൾ ടെസ്റ്റ് കോൾ', yourReminders:'നിങ്ങളുടെ ഓർമ്മപ്പെടുത്തലുകൾ', emptyReminders:'ഓർമ്മപ്പെടുത്തലുകൾ സേവ് ചെയ്തിട്ടില്ല.', dailyAt:'ദിവസവും', pauseReminder:'നിർത്തുക', resumeReminder:'വീണ്ടും തുടങ്ങുക', deleteReminder:'നീക്കുക', visualPreview:'കോൾ പ്രിവ്യൂ', callPreviewText:'തിരഞ്ഞെടുത്ത ഭാഷയും ഓർമ്മപ്പെടുത്തൽ വിവരങ്ങളും കോളിൽ ഉപയോഗിക്കും.', gotIt:'ശരി', optInSave:'സേവ് ചെയ്യുന്നതിന് മുമ്പ് കോൾ സമ്മതം നൽകുക.', reminderSaved:'ഓർമ്മപ്പെടുത്തൽ സേവ് ചെയ്തു. തിരഞ്ഞെടുത്ത സമയത്ത് വിളിക്കും.', reminderSavedSetup:'സേവ് ചെയ്തു. കോളുകൾ തുടങ്ങാൻ Indus സജ്ജീകരണം പൂർത്തിയാക്കുക.', optInTest:'ടെസ്റ്റ് കോളിന് മുമ്പ് സമ്മതം നൽകുക.', confirmCall:'ഈ നമ്പറിലേക്ക് ഇപ്പോൾ വിളിക്കട്ടെ:', callStarted:'കോൾ തുടങ്ങി. ശ്രമ ID:', requestFailed:'അഭ്യർത്ഥന പൂർത്തിയാക്കാനായില്ല.', mon:'തിങ്കൾ', tue:'ചൊവ്വ', wed:'ബുധൻ', thu:'വ്യാഴം', fri:'വെള്ളി', sat:'ശനി', sun:'ഞായർ', push:'പുഷ്', pull:'പുൾ', legs:'ലെഗ്സ്', rest:'വിശ്രമം', upperLower:'അപ്പർ / ലോവർ', fullBody:'ഫുൾ ബോഡി', sixDay:'6 ദിവസം · ശക്തി', fourDay:'4 ദിവസം · സമതുലിതം', threeDay:'3 ദിവസം · പൊതുഫിറ്റ്നസ്' },
  'pa-IN': { home:'ਮੁੱਖ', workouts:'ਕਸਰਤ', plan:'ਯੋਜਨਾ', voice:'ਵੌਇਸ ਏਜੰਟ', notifications:'ਸੂਚਨਾਵਾਂ', greeting:'ਸ਼ੁਭ ਸ਼ਾਮ, ਤ੍ਰਿਸ਼ਿਤ', train:'ਅੱਜ ਕਸਰਤ ਕਰੀਏ।', consistencyLine:'ਛੋਟੀ ਲਗਾਤਾਰ ਕੋਸ਼ਿਸ਼ ਤੁਹਾਨੂੰ ਮਜ਼ਬੂਤ ਬਣਾਉਂਦੀ ਹੈ।', streak:'ਲਗਾਤਾਰ ਦਿਨ', thisWeek:'ਇਸ ਹਫ਼ਤੇ', totalTime:'ਕੁੱਲ ਸਮਾਂ', todayWorkout:'ਅੱਜ ਦੀ ਕਸਰਤ', viewPlan:'ਯੋਜਨਾ ਵੇਖੋ', rudraAgent:'ਰੁਦ੍ਰ ਏਜੰਟ', fitnessCompanion:'ਤੁਹਾਡਾ AI ਫਿਟਨੈੱਸ ਸਾਥੀ', voicePromo:'ਆਪਣੀ ਭਾਸ਼ਾ ਵਿੱਚ ਕਾਲਾਂ, ਯਾਦ ਦਿਹਾਣੀਆਂ ਅਤੇ ਕੋਚਿੰਗ।', setVoice:'ਵੌਇਸ ਏਜੰਟ ਸੈੱਟ ਕਰੋ', progress:'ਤੁਹਾਡੀ ਤਰੱਕੀ', vsLastWeek:'ਪਿਛਲੇ ਹਫ਼ਤੇ ਨਾਲੋਂ', volume:'ਕੁੱਲ ਭਾਰ', totalReps:'ਕੁੱਲ ਰੈਪਸ', time:'ਸਮਾਂ', tracker:'ਲਗਾਤਾਰਤਾ ਟ੍ਰੈਕਰ', lastFourWeeks:'ਪਿਛਲੇ 4 ਹਫ਼ਤਿਆਂ ਦੀ ਕਸਰਤ।', thisMonth:'ਇਸ ਮਹੀਨੇ', consistency:'ਲਗਾਤਾਰਤਾ', trainTrack:'ਕਸਰਤ। ਦਰਜ। ਤਰੱਕੀ।', logExercises:'ਕਸਰਤਾਂ, ਸੈੱਟ ਅਤੇ ਭਾਰ ਦਰਜ ਕਰੋ।', edit:'ਸੋਧੋ', exercise:'ਕਸਰਤ', set:'ਸੈੱਟ', weight:'ਭਾਰ (ਕਿਲੋ)', reps:'ਰੈਪਸ', done:'ਪੂਰਾ', addExercise:'ਕਸਰਤ ਸ਼ਾਮਲ ਕਰੋ', exercises:'ਕਸਰਤਾਂ', startTimer:'ਟਾਈਮਰ ਸ਼ੁਰੂ ਕਰੋ', pauseTimer:'ਟਾਈਮਰ ਰੋਕੋ', trainingPlan:'ਤੁਹਾਡੀ ਟ੍ਰੇਨਿੰਗ ਯੋਜਨਾ।', planIntro:'ਆਪਣੇ ਮੁਤਾਬਕ ਯੋਜਨਾ ਬਣਾਓ ਅਤੇ ਨਿਯਮਿਤ ਰਹੋ।', weeklyPlan:'ਹਫ਼ਤਾਵਾਰੀ ਯੋਜਨਾ', splitIntro:'ਤੁਹਾਡਾ ਮੌਜੂਦਾ ਟ੍ਰੇਨਿੰਗ ਸਮਾਂ।', editPlan:'ਯੋਜਨਾ ਸੋਧੋ', editDay:'ਦਿਨ ਸੋਧੋ', templates:'ਯੋਜਨਾ ਨਮੂਨੇ', templatesIntro:'ਤਿਆਰ ਟ੍ਰੇਨਿੰਗ ਯੋਜਨਾ ਚੁਣੋ ਜਾਂ ਸੋਧੋ।', current:'ਮੌਜੂਦਾ', buildPlan:'ਆਪਣੀ ਯੋਜਨਾ ਬਣਾਓ', buildPlanIntro:'ਦਿਨ ਚੁਣੋ ਅਤੇ ਕਸਰਤਾਂ ਸ਼ਾਮਲ ਕਰੋ।', recover:'ਆਰਾਮ ਕਰੋ ਅਤੇ ਅਗਲੇ ਹਫ਼ਤੇ ਲਈ ਤਿਆਰ ਹੋਵੋ।', trainIntention:'ਧਿਆਨ ਨਾਲ ਸਹੀ ਢੰਗ ਨਾਲ ਕਸਰਤ ਕਰੋ।', restDay:'ਆਰਾਮ ਦਾ ਦਿਨ।', restIsPlan:'ਆਰਾਮ ਵੀ ਯੋਜਨਾ ਦਾ ਹਿੱਸਾ ਹੈ।', outbound:'ਆਊਟਬਾਊਂਡ ਵੌਇਸ ਏਜੰਟ', voiceTitle:'ਆਪਣਾ ਫਿਟਨੈੱਸ ਏਜੰਟ ਬਣਾਓ।', voiceIntro:'ਨਿੱਜੀ ਕਾਲ ਸਮਾਂ-ਸੂਚੀ ਬਣਾਓ।', phoneReminders:'ਫ਼ੋਨ ਯਾਦ-ਦਿਹਾਣੀਆਂ', routine:'ਕਾਲ ਸਮਾਂ-ਸੂਚੀ ਸੈੱਟ ਕਰੋ', routineIntro:'ਨੰਬਰ ਅਤੇ ਸਮਾਂ ਚੁਣੋ। ਤੁਹਾਡੀ ਮਨਜ਼ੂਰੀ ਤੋਂ ਬਾਅਦ ਹੀ ਕਾਲ ਹੋਵੇਗੀ।', callingReady:'ਕਾਲ ਲਈ ਤਿਆਰ', indusSetup:'Indus ਸੈੱਟਅੱਪ ਲੋੜੀਂਦਾ', serviceOffline:'ਯਾਦ-ਦਿਹਾਣੀ ਸੇਵਾ ਬੰਦ', finishSetup:'Indus ਕਾਲ ਸੈੱਟਅੱਪ ਪੂਰਾ ਕਰੋ', startService:'ਪਹਿਲਾਂ ਯਾਦ-ਦਿਹਾਣੀ ਸੇਵਾ ਚਲਾਓ', indusSetupHelp:'Indus ਵਿੱਚ ਏਜੰਟ ਅਤੇ ਫ਼ੋਨ ਕਨੈਕਸ਼ਨ ਸੈੱਟ ਕਰਕੇ ਲੋੜੀਂਦੇ ID ਜੋੜੋ।', localSetupHelp:'Vite ਨਾਲ Python ਯਾਦ-ਦਿਹਾਣੀ API ਚਲਾਓ। ਵੇਰਵਿਆਂ ਲਈ ਗਾਈਡ ਵੇਖੋ।', setupGuide:'ਸੈੱਟਅੱਪ ਗਾਈਡ', phoneNumber:'ਫ਼ੋਨ ਨੰਬਰ', reminder:'ਯਾਦ-ਦਿਹਾਣੀ', gymSession:'ਜਿਮ ਸੈਸ਼ਨ', proteinHabit:'ਪ੍ਰੋਟੀਨ / ਪੋਸ਼ਣ', callTime:'ਕਾਲ ਦਾ ਸਮਾਂ', timezone:'ਸਮਾਂ ਖੇਤਰ', preferredLanguage:'ਕਾਲ ਦੀ ਭਾਸ਼ਾ', consent:'ਚੁਣੇ ਸਮੇਂ ਤੇ Rudra ਇਸ ਨੰਬਰ ’ਤੇ ਕਾਲ ਕਰ ਸਕਦਾ ਹੈ, ਮੈਂ ਸਹਿਮਤ ਹਾਂ। ਮੈਂ ਕਦੇ ਵੀ ਰੋਕ ਜਾਂ ਮਿਟਾ ਸਕਦਾ ਹਾਂ।', saveReminder:'ਰੋਜ਼ਾਨਾ ਯਾਦ-ਦਿਹਾਣੀ ਸੰਭਾਲੋ', saving:'ਸੰਭਾਲ ਰਿਹਾ ਹੈ…', testCall:'ਹੁਣ ਟੈਸਟ ਕਾਲ ਕਰੋ', yourReminders:'ਤੁਹਾਡੀਆਂ ਯਾਦ-ਦਿਹਾਣੀਆਂ', emptyReminders:'ਹਾਲੇ ਕੋਈ ਯਾਦ-ਦਿਹਾਣੀ ਸੰਭਾਲੀ ਨਹੀਂ।', dailyAt:'ਰੋਜ਼', pauseReminder:'ਰੋਕੋ', resumeReminder:'ਮੁੜ ਸ਼ੁਰੂ ਕਰੋ', deleteReminder:'ਮਿਟਾਓ', visualPreview:'ਕਾਲ ਝਲਕ', callPreviewText:'ਕਾਲ ਵਿੱਚ ਚੁਣੀ ਭਾਸ਼ਾ ਅਤੇ ਯਾਦ-ਦਿਹਾਣੀ ਵੇਰਵੇ ਵਰਤੇ ਜਾਣਗੇ।', gotIt:'ਠੀਕ ਹੈ', optInSave:'ਸੰਭਾਲਣ ਤੋਂ ਪਹਿਲਾਂ ਕਾਲ ਲਈ ਮਨਜ਼ੂਰੀ ਦਿਓ।', reminderSaved:'ਯਾਦ-ਦਿਹਾਣੀ ਸੰਭਾਲੀ ਗਈ। ਚੁਣੇ ਸਮੇਂ ਤੇ ਕਾਲ ਹੋਵੇਗੀ।', reminderSavedSetup:'ਸੰਭਾਲਿਆ ਗਿਆ। ਕਾਲਾਂ ਲਈ Indus ਸੈੱਟਅੱਪ ਪੂਰਾ ਕਰੋ।', optInTest:'ਟੈਸਟ ਕਾਲ ਤੋਂ ਪਹਿਲਾਂ ਮਨਜ਼ੂਰੀ ਦਿਓ।', confirmCall:'ਕੀ ਹੁਣ ਇਸ ਨੰਬਰ ’ਤੇ ਕਾਲ ਕਰੀਏ:', callStarted:'ਕਾਲ ਸ਼ੁਰੂ ਹੋਈ। ਕੋਸ਼ਿਸ਼ ID:', requestFailed:'ਬੇਨਤੀ ਪੂਰੀ ਨਹੀਂ ਹੋ ਸਕੀ।', mon:'ਸੋਮ', tue:'ਮੰਗਲ', wed:'ਬੁੱਧ', thu:'ਵੀਰ', fri:'ਸ਼ੁੱਕਰ', sat:'ਸ਼ਨੀ', sun:'ਐਤ', push:'ਪੁਸ਼', pull:'ਪੁੱਲ', legs:'ਲੈਗਜ਼', rest:'ਆਰਾਮ', upperLower:'ਉੱਪਰ / ਹੇਠਾਂ', fullBody:'ਪੂਰਾ ਸਰੀਰ', sixDay:'6 ਦਿਨ · ਤਾਕਤ', fourDay:'4 ਦਿਨ · ਸੰਤੁਲਿਤ', threeDay:'3 ਦਿਨ · ਆਮ ਫਿਟਨੈੱਸ' },
  'od-IN': { home:'ମୂଳପୃଷ୍ଠା', workouts:'ବ୍ୟାୟାମ', plan:'ଯୋଜନା', voice:'ଭଏସ୍ ଏଜେଣ୍ଟ', notifications:'ସୂଚନା', greeting:'ଶୁଭ ସନ୍ଧ୍ୟା, ତ୍ରିଶିତ', train:'ଆଜି ଅଭ୍ୟାସ କରିବା।', consistencyLine:'ଛୋଟ ନିୟମିତ ପ୍ରୟାସ ଆପଣଙ୍କୁ ଶକ୍ତିଶାଳୀ କରେ।', streak:'ନିୟମିତ ଦିନ', thisWeek:'ଏହି ସପ୍ତାହ', totalTime:'ମୋଟ ସମୟ', todayWorkout:'ଆଜିର ବ୍ୟାୟାମ', viewPlan:'ଯୋଜନା ଦେଖନ୍ତୁ', rudraAgent:'ରୁଦ୍ର ଏଜେଣ୍ଟ', fitnessCompanion:'ଆପଣଙ୍କ AI ଫିଟନେସ୍ ସାଥୀ', voicePromo:'ଆପଣଙ୍କ ଭାଷାରେ କଲ୍, ସ୍ମରଣ ଏବଂ ବ୍ୟକ୍ତିଗତ କୋଚିଂ।', setVoice:'ଭଏସ୍ ଏଜେଣ୍ଟ ସେଟ୍ କରନ୍ତୁ', progress:'ଆପଣଙ୍କ ଅଗ୍ରଗତି', vsLastWeek:'ଗତ ସପ୍ତାହ ତୁଳନାରେ', volume:'ମୋଟ ଓଜନ', totalReps:'ମୋଟ ରେପ୍ସ', time:'ସମୟ', tracker:'ନିୟମିତତା ଟ୍ରାକର୍', lastFourWeeks:'ଗତ 4 ସପ୍ତାହର ବ୍ୟାୟାମ କାର୍ଯ୍ୟକଳାପ।', thisMonth:'ଏହି ମାସ', consistency:'ନିୟମିତତା', trainTrack:'ଅଭ୍ୟାସ। ଟ୍ରାକ୍। ଅଗ୍ରଗତି।', logExercises:'ବ୍ୟାୟାମ, ସେଟ୍ ଏବଂ ଓଜନ ଲେଖନ୍ତୁ।', edit:'ସମ୍ପାଦନା', exercise:'ବ୍ୟାୟାମ', set:'ସେଟ୍', weight:'ଓଜନ (କିଲୋ)', reps:'ରେପ୍ସ', done:'ସମ୍ପୂର୍ଣ୍ଣ', addExercise:'ବ୍ୟାୟାମ ଯୋଡନ୍ତୁ', exercises:'ବ୍ୟାୟାମ', startTimer:'ଟାଇମର୍ ଆରମ୍ଭ', pauseTimer:'ଟାଇମର୍ ବନ୍ଦ', trainingPlan:'ଆପଣଙ୍କ ପ୍ରଶିକ୍ଷଣ ଯୋଜନା।', planIntro:'ଆପଣଙ୍କ ପାଇଁ ଯୋଜନା ତିଆରି କରି ନିୟମିତ ରୁହନ୍ତୁ।', weeklyPlan:'ସାପ୍ତାହିକ ଯୋଜନା', splitIntro:'ଆପଣଙ୍କ ବର୍ତ୍ତମାନ ପ୍ରଶିକ୍ଷଣ କାର୍ଯ୍ୟସୂଚୀ।', editPlan:'ଯୋଜନା ବଦଳାନ୍ତୁ', editDay:'ଦିନ ବଦଳାନ୍ତୁ', templates:'ଯୋଜନା ନମୁନା', templatesIntro:'ପ୍ରସ୍ତୁତ ପ୍ରଶିକ୍ଷଣ ଯୋଜନା ବାଛନ୍ତୁ।', current:'ବର୍ତ୍ତମାନ', buildPlan:'ନିଜ ଯୋଜନା ତିଆରି କରନ୍ତୁ', buildPlanIntro:'ଦିନ ବାଛି ବ୍ୟାୟାମ ଯୋଡନ୍ତୁ।', recover:'ବିଶ୍ରାମ ନେଇ ଆଗାମୀ ସପ୍ତାହ ପାଇଁ ପ୍ରସ୍ତୁତ ହୁଅନ୍ତୁ।', trainIntention:'ଧ୍ୟାନ ଦେଇ ସଠିକ୍ ଭାବେ ଅଭ୍ୟାସ କରନ୍ତୁ।', restDay:'ବିଶ୍ରାମ ଦିନ।', restIsPlan:'ବିଶ୍ରାମ ମଧ୍ୟ ଯୋଜନାର ଅଂଶ।', outbound:'ଆଉଟବାଉଣ୍ଡ ଭଏସ୍ ଏଜେଣ୍ଟ', voiceTitle:'ଆପଣଙ୍କ ଫିଟନେସ୍ ଏଜେଣ୍ଟ ତିଆରି କରନ୍ତୁ।', voiceIntro:'ବ୍ୟକ୍ତିଗତ କଲ୍ ସମୟସୂଚୀ ତିଆରି କରନ୍ତୁ।', phoneReminders:'ଫୋନ୍ ସ୍ମରଣ', routine:'କଲ୍ ସମୟସୂଚୀ ସେଟ୍ କରନ୍ତୁ', routineIntro:'ନମ୍ବର ଏବଂ ସମୟ ବାଛନ୍ତୁ। ଅନୁମତି ପରେ ମାତ୍ର କଲ୍ ହେବ।', callingReady:'କଲ୍ ପ୍ରସ୍ତୁତ', indusSetup:'Indus ସେଟଅପ୍ ଦରକାର', serviceOffline:'ସ୍ମରଣ ସେବା ଅଫଲାଇନ୍', finishSetup:'Indus କଲ୍ ସେଟଅପ୍ ସମାପ୍ତ କରନ୍ତୁ', startService:'ପ୍ରଥମେ ସ୍ମରଣ ସେବା ଆରମ୍ଭ କରନ୍ତୁ', indusSetupHelp:'Indus ରେ ଏଜେଣ୍ଟ ଏବଂ ଫୋନ୍ ସଂଯୋଗ ସେଟ୍ କରି ଆବଶ୍ୟକ ID ଯୋଡନ୍ତୁ।', localSetupHelp:'Vite ସହିତ Python ସ୍ମରଣ API ଚଲାନ୍ତୁ। ବିବରଣୀ ପାଇଁ ଗାଇଡ୍ ଦେଖନ୍ତୁ।', setupGuide:'ସେଟଅପ୍ ଗାଇଡ୍', phoneNumber:'ଫୋନ୍ ନମ୍ବର', reminder:'ସ୍ମରଣ', gymSession:'ଜିମ୍ ସେସନ୍', proteinHabit:'ପ୍ରୋଟିନ୍ / ପୋଷଣ', callTime:'କଲ୍ ସମୟ', timezone:'ସମୟ ଅଞ୍ଚଳ', preferredLanguage:'କଲ୍ ଭାଷା', consent:'ଚୟନିତ ସମୟରେ Rudra ଏହି ନମ୍ବରକୁ କଲ୍ କରିପାରିବେ, ମୁଁ ସମ୍ମତ। ମୁଁ ଯେକୌଣସି ସମୟରେ ବନ୍ଦ କିମ୍ବା ଡିଲିଟ୍ କରିପାରିବି।', saveReminder:'ଦୈନିକ ସ୍ମରଣ ସେଭ୍ କରନ୍ତୁ', saving:'ସେଭ୍ ହେଉଛି…', testCall:'ଏବେ ଟେଷ୍ଟ କଲ୍', yourReminders:'ଆପଣଙ୍କ ସ୍ମରଣ', emptyReminders:'କୌଣସି ସ୍ମରଣ ସେଭ୍ ହୋଇନାହିଁ।', dailyAt:'ପ୍ରତିଦିନ', pauseReminder:'ବନ୍ଦ କରନ୍ତୁ', resumeReminder:'ପୁଣି ଆରମ୍ଭ କରନ୍ତୁ', deleteReminder:'ଡିଲିଟ୍ କରନ୍ତୁ', visualPreview:'କଲ୍ ପ୍ରିଭ୍ୟୁ', callPreviewText:'ଚୟନିତ ଭାଷା ଏବଂ ସ୍ମରଣ ବିବରଣୀ କଲ୍‌ରେ ବ୍ୟବହୃତ ହେବ।', gotIt:'ଠିକ୍ ଅଛି', optInSave:'ସେଭ୍ କରିବା ପୂର୍ବରୁ କଲ୍ ପାଇଁ ଅନୁମତି ଦିଅନ୍ତୁ।', reminderSaved:'ସ୍ମରଣ ସେଭ୍ ହେଲା। ଚୟନିତ ସମୟରେ କଲ୍ ହେବ।', reminderSavedSetup:'ସେଭ୍ ହେଲା। କଲ୍ ପାଇଁ Indus ସେଟଅପ୍ ସମାପ୍ତ କରନ୍ତୁ।', optInTest:'ଟେଷ୍ଟ କଲ୍ ପୂର୍ବରୁ ଅନୁମତି ଦିଅନ୍ତୁ।', confirmCall:'ଏହି ନମ୍ବରକୁ ଏବେ କଲ୍ କରିବେ:', callStarted:'କଲ୍ ଆରମ୍ଭ। ପ୍ରୟାସ ID:', requestFailed:'ଅନୁରୋଧ ସମାପ୍ତ ହୋଇପାରିଲା ନାହିଁ।', mon:'ସୋମ', tue:'ମଙ୍ଗଳ', wed:'ବୁଧ', thu:'ଗୁରୁ', fri:'ଶୁକ୍ର', sat:'ଶନି', sun:'ରବି', push:'ପୁଶ୍', pull:'ପୁଲ୍', legs:'ଲେଗ୍ସ', rest:'ବିଶ୍ରାମ', upperLower:'ଉପର / ତଳ', fullBody:'ସମ୍ପୂର୍ଣ୍ଣ ଶରୀର', sixDay:'6 ଦିନ · ଶକ୍ତି', fourDay:'4 ଦିନ · ସନ୍ତୁଳିତ', threeDay:'3 ଦିନ · ସାଧାରଣ ଫିଟନେସ୍' },
};

function useCopy() {
  const { language } = useContext(LanguageContext);
  return (key) => copy[language]?.[key] ?? extraCopy[key]?.[language] ?? copy['en-IN'][key] ?? key;
}

const extraCopy = Object.fromEntries([
  ['allTime',['All Time','अब तक','எல்லா நேரமும்','మొత్తం కాలం','সব সময়','सर्वकाळ','બધો સમય','ಎಲ್ಲಾ ಸಮಯ','എല്ലാ സമയവും','ਹਰ ਸਮੇਂ','ସବୁ ସମୟ']],
  ['pushDay',['Push Day','पुश डे','புஷ் நாள்','పుష్ డే','পুশ ডে','पुश डे','પુશ ડે','ಪುಶ್ ದಿನ','പുഷ് ദിനം','ਪੁਸ਼ ਡੇ','ପୁଶ୍ ଦିନ']],
  ['pullDay',['Pull Day','पुल डे','புல் நாள்','పుల్ డే','পুল ডে','पुल डे','પુલ ડે','ಪುಲ್ ದಿನ','പുൾ ദിനം','ਪੁੱਲ ਡੇ','ପୁଲ୍ ଦିନ']],
  ['benchPress',['Bench Press','बेंच प्रेस','பெஞ்ச் பிரஸ்','బెంచ్ ప్రెస్','বেঞ্চ প্রেস','बेंच प्रेस','બેન્ચ પ્રેસ','ಬೆಂಚ್ ಪ್ರೆಸ್','ബെഞ്ച് പ്രസ്സ്','ਬੈਂਚ ਪ੍ਰੈੱਸ','ବେଞ୍ଚ୍ ପ୍ରେସ୍']],
  ['shoulderPress',['Shoulder Press','शोल्डर प्रेस','ஷோல்டர் பிரஸ்','షోల్డర్ ప్రెస్','শোল্ডার প্রেস','शोल्डर प्रेस','શોલ્ડર પ્રેસ','ಶೋಲ್ಡರ್ ಪ್ರೆಸ್','ഷോൾഡർ പ്രസ്സ്','ਸ਼ੋਲਡਰ ਪ੍ਰੈੱਸ','ଶୋଲ୍ଡର ପ୍ରେସ୍']],
  ['dips',['Dips','डिप्स','டிப்ஸ்','డిప్స్','ডিপস','डिप्स','ડિપ્સ','ಡಿಪ್ಸ್','ഡിപ്സ്','ਡਿਪਸ','ଡିପ୍ସ']],
  ['lateralRaise',['Lateral Raise','लेटरल रेज़','லேட்டரல் ரெய்ஸ்','లేటరల్ రైజ్','ল্যাটারাল রেইজ','लेटरल रेज','લેટરલ રેઇઝ','ಲ್ಯಾಟರಲ್ ರೇಸ್','ലാറ്ററൽ റെയ്സ്','ਲੇਟਰਲ ਰੇਜ਼','ଲାଟେରାଲ୍ ରେଜ୍']],
  ['tricepsPushdown',['Triceps Pushdown','ट्राइसेप्स पुशडाउन','ட்ரைசெப்ஸ் புஷ்டவுன்','ట్రైసెప్స్ పుష్‌డౌన్','ট্রাইসেপস পুশডাউন','ट्रायसेप्स पुशडाउन','ટ્રાઇસેપ્સ પુશડાઉન','ಟ್ರೈಸೆಪ್ಸ್ ಪುಷ್‌ಡೌನ್','ട്രൈസെപ്സ് പുഷ്ഡൗൺ','ਟ੍ਰਾਈਸੈਪਸ ਪੁਸ਼ਡਾਊਨ','ଟ୍ରାଇସେପ୍ସ ପୁଶଡାଉନ୍']],
  ['squat',['Squat','स्क्वाट','ஸ்குவாட்','స్క్వాట్','স্কোয়াট','स्क्वॅट','સ્ક્વોટ','ಸ್ಕ್ವಾಟ್','സ്ക്വാറ്റ്','ਸਕੁਐਟ','ସ୍କ୍ୱାଟ୍']],
  ['deadlift',['Deadlift','डेडलिफ्ट','டெட்லிஃப்ட்','డెడ్‌లిఫ్ట్','ডেডলিফ্ট','डेडलिफ्ट','ડેડલિફ્ટ','ಡೆಡ್‌ಲಿಫ್ಟ್','ഡെഡ്‌ലിഫ്റ്റ്','ਡੈੱਡਲਿਫਟ','ଡେଡଲିଫ୍ଟ']],
  ['legPress',['Leg Press','लेग प्रेस','லெக் பிரஸ்','లెగ్ ప్రెస్','লেগ প্রেস','लेग प्रेस','લેગ પ્રેસ','ಲೆಗ್ ಪ್ರೆಸ್','ലെഗ് പ്രസ്സ്','ਲੈੱਗ ਪ੍ਰੈੱਸ','ଲେଗ୍ ପ୍ରେସ୍']],
  ['legExtension',['Leg Extension','लेग एक्सटेंशन','லெக் எக்ஸ்டென்ஷன்','లెగ్ ఎక్స్‌టెన్షన్','লেগ এক্সটেনশন','लेग एक्स्टेंशन','લેગ એક્સટેન્શન','ಲೆಗ್ ಎಕ್ಸ್‌ಟೆನ್ಶನ್','ലെഗ് എക്സ്റ്റൻഷൻ','ਲੈੱਗ ਐਕਸਟੈਂਸ਼ਨ','ଲେଗ୍ ଏକ୍ସଟେନ୍ସନ୍']],
  ['legCurl',['Leg Curl','लेग कर्ल','லெக் கர்ல்','లెగ్ కర్ల్','লেগ কার্ল','लेग कर्ल','લેગ કર્લ','ಲೆಗ್ ಕರ್ಲ್','ലെഗ് കർൾ','ਲੈੱਗ ਕਰਲ','ଲେଗ୍ କର୍ଲ']],
  ['sets',['sets','सेट','செட்கள்','సెట్లు','সেট','सेट','સેટ','ಸೆಟ್‌ಗಳು','സെറ്റുകൾ','ਸੈੱਟ','ସେଟ୍']],
  ['chest',['Chest','छाती','மார்பு','ఛాతీ','বুক','छाती','છાતી','ಎದೆ','നെഞ്ച്','ਛਾਤੀ','ଛାତି']],
  ['shoulders',['Shoulders','कंधे','தோள்கள்','భుజాలు','কাঁধ','खांदे','ખભા','ಭುಜಗಳು','തോളുകൾ','ਮੋਢੇ','କାନ୍ଧ']],
  ['chestTriceps',['Chest · Triceps','छाती · ट्राइसेप्स','மார்பு · ட்ரைசெப்ஸ்','ఛాతీ · ట్రైసెప్స్','বুক · ট্রাইসেপস','छाती · ट्रायसेप्स','છાતી · ટ્રાઇસેપ્સ','ಎದೆ · ಟ್ರೈಸೆಪ್ಸ್','നെഞ്ച് · ട്രൈസെപ്സ്','ਛਾਤੀ · ਟ੍ਰਾਈਸੈਪਸ','ଛାତି · ଟ୍ରାଇସେପ୍ସ']],
  ['quadsGlutes',['Quads · Glutes','क्वाड्स · ग्लूट्स','குவாட்ஸ் · குளூட்ஸ்','క్వాడ్స్ · గ్లూట్స్','কোয়াডস · গ্লুটস','क्वाड्स · ग्लूट्स','ક્વાડ્સ · ગ્લૂટ્સ','ಕ್ವಾಡ್ಸ್ · ಗ್ಲೂಟ್ಸ್','ക്വാഡ്സ് · ഗ്ലൂട്ട്സ്','ਕਵਾਡਸ · ਗਲੂਟਸ','କ୍ୱାଡ୍ସ · ଗ୍ଲୁଟ୍ସ']],
  ['hamstringsBack',['Hamstrings · Back','हैमस्ट्रिंग · पीठ','ஹாம்ஸ்ட்ரிங் · முதுகு','హామ్‌స్ట్రింగ్స్ · వీపు','হ্যামস্ট্রিং · পিঠ','हॅमस्ट्रिंग · पाठ','હેમસ્ટ્રિંગ · પીઠ','ಹ್ಯಾಮ್‌ಸ್ಟ್ರಿಂಗ್ · ಬೆನ್ನು','ഹാംസ്ട്രിംഗ് · പുറം','ਹੈਮਸਟ੍ਰਿੰਗ · ਪਿੱਠ','ହାମଷ୍ଟ୍ରିଙ୍ଗ୍ · ପିଠି']],
  ['quads',['Quads','क्वाड्स','குவாட்ஸ்','క్వాడ్స్','কোয়াডস','क्वाड्स','ક્વાડ્સ','ಕ್ವಾಡ್ಸ್','ക്വാഡ്സ്','ਕਵਾਡਸ','କ୍ୱାଡ୍ସ']],
  ['triceps',['Triceps','ट्राइसेप्स','ட்ரைசெப்ஸ்','ట్రైసెప్స్','ট্রাইসেপস','ट्रायसेप्स','ટ્રાઇસેપ્સ','ಟ್ರೈಸೆಪ್ಸ್','ട്രൈസെപ്സ്','ਟ੍ਰਾਈਸੈਪਸ','ଟ୍ରାଇସେପ୍ସ']],
  ['biceps',['Biceps','बाइसेप्स','பைசெப்ஸ்','బైసెప్స్','বাইসেপস','बायसेप्स','બાઇસેપ્સ','ಬೈಸೆಪ್ಸ್','ബൈസെപ്സ്','ਬਾਈਸੈਪਸ','ବାଇସେପ୍ସ']],
  ['legsMuscle',['Legs','पैर','கால்கள்','కాళ్లు','পা','पाय','પગ','ಕಾಲುಗಳು','കാലുകൾ','ਲੱਤਾਂ','ଗୋଡ଼']],
  ['back',['Back','पीठ','முதுகு','వీపు','পিঠ','पाठ','પીઠ','ಬೆನ್ನು','പുറം','ਪਿੱਠ','ପିଠି']],
].map(([key, values]) => [key, Object.fromEntries(languageOptions.map(([code], index) => [code, values[index]]))]));

const exerciseLabelKeys = { 'Bench Press':'benchPress','Shoulder Press':'shoulderPress','Dips':'dips','Lateral Raise':'lateralRaise','Triceps Pushdown':'tricepsPushdown','Squat':'squat','Deadlift':'deadlift','Leg Press':'legPress','Leg Extension':'legExtension','Leg Curl':'legCurl' };
const localExercise = (name, t) => t(exerciseLabelKeys[name] || name);
const muscleLabelKeys = { 'Chest':'chest','Shoulders':'shoulders','Chest · Triceps':'chestTriceps','Quads · Glutes':'quadsGlutes','Hamstrings · Back':'hamstringsBack','Quads':'quads','Triceps':'triceps','Biceps':'biceps','Legs':'legsMuscle','Back':'back' };
const localMuscle = (name, t) => t(muscleLabelKeys[name] || name);

function PixelIntro({ onDone }) {
  const canvasRef = useRef(null);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const previousOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    const ctx = canvas.getContext('2d');
    const image = new Image();
    let frame = 0;
    let timer;
    let cancelled = false;
    let resizeObserver;

    const paint = () => {
      if (!canvas || !image.complete || !image.naturalWidth) return;
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.fillStyle = '#18251a';
      ctx.fillRect(0, 0, rect.width, rect.height);
      // Fill the viewport like a full-bleed splash; crop the outer background evenly.
      const scale = Math.max(rect.width / image.naturalWidth, rect.height / image.naturalHeight);
      const w = image.naturalWidth * scale;
      const h = image.naturalHeight * scale;
      ctx.drawImage(image, (rect.width - w) / 2, (rect.height - h) / 2, w, h);
    };

    image.onload = () => {
      paint();
      resizeObserver = new ResizeObserver(paint);
      resizeObserver.observe(canvas);
      timer = window.setTimeout(() => {
        const rect = canvas.getBoundingClientRect();
        const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
        const tile = Math.max(8, Math.round(12 * dpr) / dpr);
        const cols = Math.ceil(rect.width / tile);
        const rows = Math.ceil(rect.height / tile);
        const cells = Array.from({ length: cols * rows }, (_, i) => i);
        for (let i = cells.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [cells[i], cells[j]] = [cells[j], cells[i]];
        }
        const batch = Math.max(24, Math.ceil(cells.length / 34));
        const dissolve = () => {
          for (let n = 0; n < batch && frame < cells.length; n++, frame++) {
            const cell = cells[frame];
            const x = (cell % cols) * tile;
            const y = Math.floor(cell / cols) * tile;
            ctx.clearRect(x, y, tile + 1, tile + 1);
            ctx.fillStyle = '#18251a';
            ctx.fillRect(x, y, tile, tile);
          }
          if (frame < cells.length && !cancelled) requestAnimationFrame(dissolve);
          else if (!cancelled) {
            setLeaving(true);
            window.setTimeout(onDone, 420);
          }
        };
        requestAnimationFrame(dissolve);
      }, 850);
    };
    image.src = A('image_4', 'rudra_full_logo_lockup');
    return () => {
      cancelled = true;
      clearTimeout(timer);
      resizeObserver?.disconnect();
      document.documentElement.style.overflow = previousOverflow;
    };
  }, [onDone]);

  return (
    <div className={`pixel-intro ${leaving ? 'pixel-intro--leaving' : ''}`} aria-label="Rudra">
      <canvas ref={canvasRef} />
      <span className="intro-caption">STEADY WORK. STRONGER DAYS.</span>
    </div>
  );
}

function WovenTrackerBanner() {
  const t = useCopy();
  const days = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
  const activity = [1,0,1,1,0,0,0, 0,1,0,1,1,0,0, 1,1,0,1,0,1,0, 1,0,0,1,0,0,1, 1,1,0,1,0,1,0, 0,1,1,0,1,1,0, 1,0,1,0,0,1,0, 1,1,0,0,1,0,1, 0,1,1,1,0,0,1, 1,0,1,0,1,0,0, 1,1,0,1,0,1,0, 0,1,0,1,1,0,1, 1,0,1,0,1,0,1, 1,1,0,0,1,0,1, 0,1,0,1,0,1,0, 1,1,0,1,0,0,1];

  return (
    <section className="consistency-card" aria-labelledby="consistency-title">
      <div className="consistency-content">
        <div className="consistency-title"><CalendarDays size={31}/><div><h2 id="consistency-title">{t('tracker')}</h2><p>{t('lastFourWeeks')}</p></div></div>
        <div className="consistency-chart" aria-label="Activity by weekday across the last four weeks">
          <div className="consistency-week-labels"><span aria-hidden="true" />{Array.from({length:4},(_,week)=><span key={week}>{languageOptions[0][1] === 'English' ? `Week ${week+1}` : `${week+1} ${t('thisWeek')}`}</span>)}</div>
          {Array.from({length:4},(_,block)=><div className="consistency-week" key={block} aria-label={`Activity block ${block+1}`}>
            <div className="consistency-days">{days.map((day,index)=><span key={index}>{day}</span>)}</div>
            <div className="consistency-cells">{Array.from({length:28},(_,cell)=>{
              const value=activity[block*28+cell];
              return <i key={cell} className={value?`heat heat-${((block*28+cell)%3)+1}`:'heat'} />;
            })}</div>
          </div>)}
        </div>
        <div className="consistency-score"><small>{t('thisMonth')}</small><strong>86%</strong><span>{t('consistency')}</span></div>
      </div>
      <div className="tracker-art" aria-hidden="true">
        <img className="tracker-landscape" src={A('image_3','consistency_pixel_landscape')} alt="" />
      </div>
    </section>
  );
}

function Header({ page, setPage, language, setLanguage }) {
  const t = useCopy();
  const nav = [
    ['home', t('home'), Home], ['workouts', t('workouts'), Dumbbell], ['plan', t('plan'), CalendarDays], ['voice', t('voice'), AudioLines],
  ];
  return (
    <header className="topbar">
      <button className="brand" onClick={() => setPage('home')} aria-label="Rudra home">
        <img src={A('image_1', 'brand_logo')} alt="Rudra" />
      </button>
      <nav className="main-nav" aria-label="Main navigation">
        {nav.map(([id, label, Icon]) => (
          <button key={id} className={`nav-item ${page === id ? 'is-active' : ''}`} onClick={() => setPage(id)}>
            <Icon size={19} strokeWidth={2.1} /> <span>{label}</span>
          </button>
        ))}
      </nav>
      <div className="top-actions">
        <label className="language-picker"><span className="sr-only">{t('preferredLanguage')}</span><select value={language} onChange={event => setLanguage(event.target.value)} aria-label={t('preferredLanguage')}>{languageOptions.map(([code,name])=><option key={code} value={code}>{name}</option>)}</select></label>
        <button className="icon-button notification-button" aria-label={t('notifications')}><Bell size={19} /><i /></button>
        <button className="avatar-button" aria-label="Profile"><img src={A('image_3', 'header_avatar')} alt="Trishit" /></button>
      </div>
    </header>
  );
}

function SectionHeader({ eyebrow, title, subtitle, art, children }) {
  return (
    <section className="section-hero">
      {art && <img className="section-hero-art" src={art} alt="" />}
      <div className="section-hero-copy">
        <span className="eyebrow">{eyebrow}</span>
        <h1>{title}</h1>
        <p>{subtitle}</p>
        {children}
      </div>
      <div className="hero-ticks" aria-hidden="true"><i /><i /><i /></div>
    </section>
  );
}

const exercises = [
  { name: 'Bench Press', muscle: 'Chest', sprite: A('image_1', 'bench_press_sprite'), sets: [{ weight: 62.5, reps: 8, done: true }, { weight: 62.5, reps: 8, done: true }, { weight: 65, reps: 6, done: false }] },
  { name: 'Shoulder Press', muscle: 'Shoulders', sprite: A('image_1', 'shoulder_press_sprite'), sets: [{ weight: 20, reps: 12, done: true }, { weight: 20, reps: 10, done: false }, { weight: 22.5, reps: 8, done: false }] },
  { name: 'Dips', muscle: 'Chest · Triceps', sprite: A('image_1', 'dips_sprite'), sets: [{ weight: 'BW', reps: 15, done: false }, { weight: 'BW', reps: 12, done: false }, { weight: 'BW', reps: 10, done: false }] },
];

function StatCard({ icon: Icon, number, label, tone }) {
  return <div className="stat-card"><span className={`stat-icon ${tone || ''}`}><Icon size={22} /></span><strong>{number}</strong><small>{label}</small></div>;
}

function HomePage({ setPage }) {
  const t = useCopy();
  const quickExercises = [
    ['Bench Press', '4 sets × 8–12', A('image_3','bench_press_sprite')],
    ['Shoulder Press', '3 sets × 8–12', A('image_3','shoulder_press_sprite')],
    ['Dips', '3 sets × 10–15', A('image_3','dips_sprite')],
    ['Lateral Raise', '3 sets × 12–15', A('image_3','lateral_raise_sprite')],
    ['Triceps Pushdown', '3 sets × 12–15', A('image_3','triceps_pushdown_sprite')],
  ];
  return (
    <main className="page-wrap home-page">
      <div className="welcome-row">
        <div><p className="welcome-line">{t('greeting')}</p><h1>{t('train')}</h1><p className="welcome-sub">{t('consistencyLine')}</p><div className="hero-ticks"><i/><i/><i/></div></div>
        <div className="stats-row">
          <StatCard icon={Flame} number="12" label={t('streak')} tone="fire" />
          <StatCard icon={Dumbbell} number="4" label={<>{t('workouts')}<br/>{t('thisWeek')}</>} />
          <StatCard icon={Clock3} number="3.2h" label={t('totalTime')} />
        </div>
      </div>
      <div className="home-grid">
        <div className="home-main-column">
          <button className="home-banner image-banner" onClick={() => setPage('workouts')} aria-label="Open today's workout">
            <img src={A('image_3','home_hero_landscape_person')} alt="Stay consistent, get stronger" />
          </button>
          <div className="section-title-row">
            <div><h2>{t('todayWorkout')}</h2><p>{t('push')} · 5 {t('exercises')} · ~ 50 min</p></div>
            <button className="pill-button" onClick={() => setPage('plan')}><CalendarDays size={18}/> {t('viewPlan')}</button>
          </div>
          <div className="quick-exercises">
            {quickExercises.map(([name, sub, sprite]) => { const [count, range] = sub.split(' sets × '); return <button className="quick-exercise" key={name} onClick={() => setPage('workouts')}><div className="quick-sprite"><img src={sprite} alt="" /></div><strong>{localExercise(name,t)}</strong><span>{count} {t('sets')} × {range}</span></button>; })}
          </div>
        </div>
        <aside className="home-side-column">
          <button className="voice-promo" onClick={() => setPage('voice')}>
            <div className="voice-promo-copy"><AudioLines size={25}/><div><h3>{t('rudraAgent')}</h3><span>{t('fitnessCompanion')}</span></div></div>
            <p>{t('voicePromo')}</p>
            <span className="dark-cta"><Phone size={16} fill="currentColor"/> {t('setVoice')} <ChevronRight size={18}/></span>
            <img className="voice-promo-art" src={A('image_3','agent_headphone_illustration')} alt="" />
          </button>
          <div className="progress-card card-surface">
            <div className="progress-heading"><div><span className="bar-icon"><TrendingUp size={21}/></span><h3>{t('progress')}</h3></div><div className="range-pills"><button className="selected">{t('thisWeek')}</button><button>{t('thisMonth')}</button><button>{t('allTime')}</button></div></div>
            <div className="progress-summary"><strong>↑ 12%</strong><span>{t('vsLastWeek')}</span></div>
            <img className="progress-art" src={A('image_3','progress_chart_art')} alt="Weekly progress chart" />
            <div className="progress-metrics"><div><span>◈</span><small>{t('volume')}</small><b>12,450 kg</b></div><div><span>▱</span><small>{t('totalReps')}</small><b>12,450</b></div><div><Clock3 size={19}/><small>{t('time')}</small><b>3.2 h</b></div></div>
          </div>
        </aside>
      </div>
      <WovenTrackerBanner />
    </main>
  );
}

function WorkoutsPage() {
  const t = useCopy();
  const [rows, setRows] = useState(exercises);
  const [running, setRunning] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const [selected, setSelected] = useState('Push Day');
  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => setSeconds(s => s + 1), 1000);
    return () => clearInterval(id);
  }, [running]);
  const clock = `${String(Math.floor(seconds/60)).padStart(2,'0')}:${String(seconds%60).padStart(2,'0')}`;
  const updateSet = (exerciseIndex, setIndex, field, delta) => setRows(current => current.map((exercise, ei) => ei !== exerciseIndex ? exercise : ({ ...exercise, sets: exercise.sets.map((set, si) => si !== setIndex ? set : ({ ...set, [field]: typeof set[field] === 'number' ? Math.max(field === 'weight' ? 0 : 1, set[field] + delta) : set[field] })) })));
  const toggleSet = (exerciseIndex, setIndex) => setRows(current => current.map((exercise, ei) => ei !== exerciseIndex ? exercise : ({ ...exercise, sets: exercise.sets.map((set, si) => si === setIndex ? { ...set, done: !set.done } : set) })));
  return (
    <main className="page-wrap section-page workouts-page">
      <SectionHeader eyebrow={t('workouts').toUpperCase()} title={t('trainTrack')} subtitle={t('logExercises')} art={A('image_1','workout_hero_landscape')} />
      <div className="workout-layout">
        <section className="workout-log card-surface">
          <div className="workout-log-header"><button className="select-pill" onClick={() => setSelected(selected === 'Push Day' ? 'Pull Day' : 'Push Day')}>{selected === 'Push Day' ? t('pushDay') : t('pullDay')} <ChevronDown size={16}/></button><span>5 {t('exercises')} · ~ 50 min</span><button className="pill-button"><Pencil size={15}/> {t('edit')}</button></div>
          <div className="table-labels"><span>{t('exercise')}</span><span>{t('set')}</span><span>{t('weight')}</span><span>{t('reps')}</span><span>{t('done')}</span></div>
          {rows.map((exercise, ei) => <article className="exercise-row" key={exercise.name}>
            <div className="exercise-identity"><span className="drag-dots">⠿</span><img src={exercise.sprite} alt=""/><div><h3>{localExercise(exercise.name,t)}</h3><small>{localMuscle(exercise.muscle,t)}</small></div></div>
            <div className="sets-stack">{exercise.sets.map((set,si)=><div className="set-line" key={si}><span className="set-number">{si+1}</span><div className="stepper"><button onClick={()=>updateSet(ei,si,'weight',-2.5)} aria-label={`Reduce ${exercise.name} weight`}>−</button><b>{set.weight}</b><button onClick={()=>updateSet(ei,si,'weight',2.5)} aria-label={`Increase ${exercise.name} weight`}>+</button></div><div className="stepper reps-stepper"><button onClick={()=>updateSet(ei,si,'reps',-1)} aria-label={`Reduce ${exercise.name} reps`}>−</button><b>{set.reps}</b><button onClick={()=>updateSet(ei,si,'reps',1)} aria-label={`Increase ${exercise.name} reps`}>+</button></div><button className={`set-check ${set.done?'checked':''}`} onClick={()=>toggleSet(ei,si)} aria-label={set.done?'Mark set incomplete':'Mark set complete'}>{set.done&&<Check size={16}/>}</button></div>)}</div>
            <button className="row-more" aria-label={`More ${exercise.name} options`}><MoreHorizontal size={20}/></button>
          </article>)}
          <button className="add-exercise"><Plus size={17}/> {t('addExercise')}</button>
        </section>
        <aside className="workout-sidebar">
          <div className="timer-card card-surface"><div><img src={A('image_1','timer_icon')} alt=""/><strong>{clock}</strong></div><button className="timer-play" onClick={()=>setRunning(!running)} aria-label={running?'Pause workout timer':'Start workout timer'}>{running?<Pause size={21} fill="currentColor"/>:<Play size={21} fill="currentColor"/>}</button><button className="icon-button"><MoreHorizontal/></button></div>
          <div className="exercise-library card-surface"><div className="library-heading"><div><img src={A('image_1','exercise_section_icon')} alt=""/><h2>Exercises</h2></div><button className="small-add"><Plus size={15}/> Add Exercise</button></div>
            {[
              ['Lateral Raise','Shoulders',A('image_1','lateral_raise_sprite')],['Triceps Pushdown','Triceps',A('image_1','triceps_pushdown_sprite')],['Bicep Curl','Biceps',A('image_1','bicep_curl_sprite')],['Squat','Legs',A('image_1','squat_sprite')],['Deadlift','Back',A('image_1','deadlift_sprite')],
            ].map(([name,muscle,img])=><button className="library-item" key={name}><img src={img} alt=""/><span><strong>{localExercise(name,t)}</strong><small>{localMuscle(muscle,t)} · 3 {t('sets')}</small></span><ChevronRight size={17}/></button>)}
          </div>
        </aside>
      </div>
    </main>
  );
}

const planDays = [
  { day: 'Mon', type: 'Push', icon: A('image_1','bench_press_sprite') }, { day: 'Tue', type: 'Pull', icon: A('image_1','deadlift_sprite') }, { day: 'Wed', type: 'Legs', icon: A('image_1','squat_sprite') }, { day: 'Thu', type: 'Push', icon: A('image_1','bench_press_sprite') }, { day: 'Fri', type: 'Pull', icon: A('image_1','deadlift_sprite') }, { day: 'Sat', type: 'Legs', icon: A('image_1','squat_sprite') }, { day: 'Sun', type: 'Rest', icon: null },
];
const planExercises = [
  ['Squat','Quads · Glutes',A('image_5','squat_sprite'),'4 × 6–8','2–3 min'],['Deadlift','Hamstrings · Back',A('image_5','deadlift_sprite'),'3 × 5–6','2–3 min'],['Leg Press','Quads',A('image_5','leg_press_sprite'),'3 × 10–12','1–2 min'],['Leg Extension','Quads',A('image_5','leg_extension_sprite'),'3 × 12–15','1–2 min'],['Leg Curl','Hamstrings',A('image_5','leg_curl_sprite'),'3 × 12–15','1–2 min'],
];
function PlanPage() {
  const t = useCopy();
  const [activeDay, setActiveDay] = useState(2);
  const [planType, setPlanType] = useState('PPL (6-Day Split)');
  return (
    <main className="page-wrap section-page plan-page">
      <SectionHeader eyebrow={t('plan').toUpperCase()} title={t('trainingPlan')} subtitle={t('planIntro')} art={A('image_5','plan_hero_landscape_person')} />
      <div className="plan-layout">
        <div className="plan-main-column">
          <section className="weekly-plan card-surface">
            <div className="plan-card-heading"><div className="heading-with-icon"><CalendarDays/><div><h2>{t('weeklyPlan')}</h2><p>{t('splitIntro')}</p></div></div><div className="plan-card-actions"><button className="select-pill" onClick={()=>setPlanType(planType==='PPL (6-Day Split)'?'Upper / Lower':'PPL (6-Day Split)')}>{planType}<ChevronDown size={15}/></button><button className="pill-button"><Pencil size={15}/> {t('editPlan')}</button></div></div>
            <div className="week-strip">{planDays.map((d,i)=><button className={`week-day ${activeDay===i?'selected':''}`} key={d.day} onClick={()=>setActiveDay(i)}><b>{t(d.day.toLowerCase())}</b><span>{t(d.type.toLowerCase())}</span>{d.icon?<img src={d.icon} alt=""/>:<Leaf className="week-rest-leaf" size={28}/>}</button>)}</div>
          </section>
          <section className="day-plan card-surface">
            <div className="day-plan-heading"><div className="heading-with-icon"><Dumbbell/><div><h2>{t(planDays[activeDay].day.toLowerCase())} — {t(planDays[activeDay].type.toLowerCase())}</h2><p>{planDays[activeDay].type==='Rest'?t('recover'):t('trainIntention')}</p></div></div><span className="duration-chip"><Clock3 size={15}/> ~ 55 min</span><button className="pill-button"><Pencil size={15}/> {t('editDay')}</button></div>
            <div className="plan-table-head"><span>Exercise</span><span>Sets × Reps</span><span>Rest</span><span/></div>
            {planDays[activeDay].type==='Rest' ? <div className="rest-state"><Leaf size={38}/><strong>{t('restDay')}</strong><span>{t('restIsPlan')}</span></div> : planExercises.map(([name,muscle,img,sets,rest])=><div className="plan-exercise-row" key={name}><span className="plan-exercise-name"><i className="drag-dots">⠿</i><img src={img} alt=""/><span><b>{localExercise(name,t)}</b><small>{localMuscle(muscle,t)}</small></span></span><button className="plan-value">{sets}<ChevronDown size={14}/></button><button className="plan-value"><Clock3 size={14}/>{rest}<ChevronDown size={14}/></button><button className="icon-button"><MoreHorizontal size={19}/></button></div>)}
            {planDays[activeDay].type!=='Rest'&&<button className="add-exercise"><Plus size={17}/> {t('addExercise')}</button>}
          </section>
        </div>
        <aside className="plan-sidebar card-surface"><div className="sidebar-heading"><span className="stack-icon">▱</span><div><h2>{t('templates')}</h2><p>{t('templatesIntro')}</p></div></div>
          {[
            ['Push Pull Legs (PPL)',t('sixDay'),A('image_5','plan_template_ppl_illustration'),true],[t('upperLower'),t('fourDay'),A('image_5','plan_template_upper_lower_illustration'),false],[t('fullBody'),t('threeDay'),A('image_5','plan_template_full_body_illustration'),false],
          ].map(([name,sub,img,current])=><button className={`template-item ${current?'current':''}`} key={name}><img src={img} alt=""/><span><b>{name}</b><small>{sub}</small></span>{current?<em>{t('current')}</em>:<ChevronRight size={18}/>}</button>)}
          <button className="build-plan-card"><span className="build-plan-icon"><Plus size={21}/></span><span><b>{t('buildPlan')}</b><small>{t('buildPlanIntro')}</small></span><span className="build-arrow"><ChevronRight/></span></button>
        </aside>
      </div>
    </main>
  );
}

const flowSeed = [
  { id:'gym', title:'Gym Session', time:'Daily · 7:00 AM', icon:A('image_2','active_flow_gym_icon'), active:true },
  { id:'meal', title:'Protein Intake', time:'Daily · 1:00 PM', icon:A('image_2','active_flow_meal_icon'), active:true },
  { id:'check', title:'Workout Check', time:'Daily · 8:00 PM', icon:A('image_2','active_flow_check_icon'), active:true },
];

function CallReminderSetup() {
  const t = useCopy();
  const { language } = useContext(LanguageContext);
  const [phone, setPhone] = useState('');
  const [reminderType, setReminderType] = useState('gym');
  const [reminderTime, setReminderTime] = useState('07:00');
  const [timezone] = useState(() => Intl.DateTimeFormat().resolvedOptions().timeZone || 'Asia/Kolkata');
  const [consent, setConsent] = useState(false);
  const [reminders, setReminders] = useState([]);
  const [apiReady, setApiReady] = useState(false);
  const [apiOnline, setApiOnline] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');

  const readResponse = async (response) => {
    const data = response.status === 204 ? {} : await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(data.detail || t('requestFailed'));
    return data;
  };
  const refresh = async () => {
    const [healthResponse, listResponse] = await Promise.all([fetch(API('/api/health')), fetch(API('/api/reminders'))]);
    const health = await readResponse(healthResponse);
    const list = await readResponse(listResponse);
    setApiOnline(true);
    setApiReady(health.voice_agent_ready);
    setReminders(list.reminders || []);
  };
  useEffect(() => {
    let mounted = true;
    Promise.all([fetch(API('/api/health')), fetch(API('/api/reminders'))]).then(async ([healthResponse, listResponse]) => {
      const [health, list] = await Promise.all([readResponse(healthResponse), readResponse(listResponse)]);
      if (mounted) { setApiOnline(true); setApiReady(health.voice_agent_ready); setReminders(list.reminders || []); }
    }).catch(() => { if (mounted) setApiOnline(false); });
    return () => { mounted = false; };
  }, []);
  const saveReminder = async (event) => {
    event.preventDefault();
    if (!consent) return setMessage(t('optInSave'));
    setBusy(true); setMessage('');
    try {
      await readResponse(await fetch(API('/api/reminders'), { method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify({phone,reminder_type:reminderType,reminder_time:reminderTime,timezone,preferred_language:language,consent}) }));
      await refresh();
      setMessage(apiReady ? t('reminderSaved') : t('reminderSavedSetup'));
    } catch (error) { setMessage(error.message); }
    finally { setBusy(false); }
  };
  const placeTestCall = async () => {
    if (!consent) return setMessage(t('optInTest'));
    if (!window.confirm(`${t('confirmCall')} ${phone}?`)) return;
    setBusy(true); setMessage('');
    try {
      const result = await readResponse(await fetch(API('/api/calls/test'), { method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify({phone,reminder_type:reminderType,reminder_time:reminderTime,timezone,preferred_language:language,consent,confirm_call:true}) }));
      setMessage(`${t('callStarted')} ${result.attempt_id}`);
    } catch (error) { setMessage(error.message); }
    finally { setBusy(false); }
  };
  const toggleReminder = async (reminder) => {
    setBusy(true); setMessage('');
    try { await readResponse(await fetch(API(`/api/reminders/${reminder.id}?active=${!reminder.active}`), {method:'PATCH'})); await refresh(); }
    catch (error) { setMessage(error.message); }
    finally { setBusy(false); }
  };
  const removeReminder = async (id) => {
    setBusy(true); setMessage('');
    try { await readResponse(await fetch(API(`/api/reminders/${id}`), {method:'DELETE'})); await refresh(); }
    catch (error) { setMessage(error.message); }
    finally { setBusy(false); }
  };
  return <>
    <section className="voice-reminder-panel" aria-labelledby="routine-title">
      <div className="reminder-panel-heading">
        <div className="phone-emblem"><img src={V('icons','phone_large')} alt="" /></div>
        <div className="reminder-heading-copy"><span className="eyebrow">{t('phoneReminders')}</span><h2 id="routine-title">{t('routine')}</h2><p>{t('routineIntro')}</p><small className="call-language-value">{t('preferredLanguage')}: {languageOptions.find(([code])=>code===language)?.[1]}</small></div>
        <img className="reminder-wave" src={V('icons','voice_waveform')} alt="" />
        <span className={`api-status ${apiReady?'ready':apiOnline?'needs-setup':'offline'}`}><i />{apiReady?t('callingReady'):apiOnline?t('indusSetup'):t('serviceOffline')}</span>
      </div>
      {!apiReady&&<div className="indus-setup-note"><Phone size={18}/><p><b>{apiOnline?t('finishSetup'):t('startService')}</b><span>{apiOnline?t('indusSetupHelp'):t('localSetupHelp')}</span></p><a href="/indus-outbound-setup.md" target="_blank" rel="noreferrer">{t('setupGuide')} <ChevronRight size={15}/></a></div>}
      <form className="reminder-form voice-reminder-form" onSubmit={saveReminder}>
        <label className="reminder-field phone-field"><span><Phone size={16}/>{t('phoneNumber')}</span><input type="tel" inputMode="tel" autoComplete="tel" placeholder="+91 98765 43210" value={phone} onChange={event=>setPhone(event.target.value)} required /></label>
        <label className="reminder-field"><span><Dumbbell size={17}/>{t('reminder')}</span><select value={reminderType} onChange={event=>setReminderType(event.target.value)}><option value="gym">{t('gymSession')}</option><option value="protein">{t('proteinHabit')}</option></select></label>
        <label className="reminder-field"><span><Clock3 size={16}/>{t('callTime')}</span><input type="time" value={reminderTime} onChange={event=>setReminderTime(event.target.value)} required /></label>
        <div className="reminder-field timezone-field"><span><img src={V('icons','timezone_globe')} alt=""/>{t('timezone')}</span><b>{timezone}</b></div>
        <label className="call-consent"><input type="checkbox" checked={consent} onChange={event=>setConsent(event.target.checked)} /><span>{t('consent')}</span></label>
        <div className="reminder-actions"><button className="save-button" type="submit" disabled={busy||!apiOnline}><AudioLines size={17}/>{busy?t('saving'):t('saveReminder')}<ChevronRight size={17}/></button><button className="test-call" type="button" onClick={placeTestCall} disabled={busy||!apiOnline||!apiReady}><Phone size={16}/>{t('testCall')}</button></div>
      </form>
      {message&&<p className="call-message" role="status">{message}</p>}
    </section>
    <section className="voice-reminders-strip" aria-labelledby="saved-reminders-title"><div className="reminders-strip-title"><CalendarDays size={28}/><h2 id="saved-reminders-title">{t('yourReminders')}</h2></div><div className="reminders-strip-content">{reminders.length===0?<p className="empty-reminders">{t('emptyReminders')}</p>:reminders.map(reminder=><div className={`saved-reminder ${reminder.active?'':'paused'}`} key={reminder.id}><span className="reminder-kind-icon">{reminder.reminder_type==='gym'?<Dumbbell size={18}/>:<Flame size={18}/>}</span><span className="saved-reminder-copy"><b>{reminder.reminder_type==='gym'?t('gymSession'):t('proteinHabit')}</b><small>{t('dailyAt')} {reminder.reminder_time} · {reminder.timezone} · {reminder.phone} · {languageOptions.find(([code])=>code===(reminder.preferred_language||'en-IN'))?.[1]||reminder.preferred_language}</small></span><button className={`switch ${reminder.active?'on':''}`} role="switch" aria-checked={reminder.active} aria-label={reminder.active?t('pauseReminder'):t('resumeReminder')} disabled={busy} onClick={()=>toggleReminder(reminder)}><i/></button><button className="icon-button" aria-label={t('deleteReminder')} disabled={busy} onClick={()=>removeReminder(reminder.id)}><X size={17}/></button></div>)}</div></section>
  </>;
}

function VoicePage() {
  return <main className="page-wrap section-page voice-page voice-page-redesign">
    <section className="voice-hero">
      <img className="voice-frame-art" src={A('image_2','voice_agent_hero_landscape')} alt="Pixel-art Voice Agent banner" />
      <div className="voice-hero-copy">
        <span className="eyebrow"><i /> YOUR ROUTINE, WITH SUPPORT</span>
        <h1>Your coach,<br /><em>in your corner.</em></h1>
        <p>Personalized fitness calls to help you stay consistent.</p>
      </div>
    </section>
    <CallReminderSetup />
  </main>;
}

function App() {
  const [page, setPage] = useState('home');
  const [language, setLanguage] = useState(() => localStorage.getItem('rudra-language') || 'en-IN');
  useEffect(() => { localStorage.setItem('rudra-language', language); }, [language]);
  const translate = useMemo(() => (key) => copy[language]?.[key] ?? copy['en-IN'][key] ?? key, [language]);
  const [intro, setIntro] = useState(true);
  const finishIntro = useMemo(() => () => setIntro(false), []);
  return <LanguageContext.Provider value={{language,t:translate}}><div className="app-shell"><Header page={page} setPage={setPage} language={language} setLanguage={setLanguage}/>{page==='home'?<HomePage setPage={setPage}/>:page==='workouts'?<WorkoutsPage/>:page==='plan'?<PlanPage/>:<VoicePage/>}{intro&&<PixelIntro onDone={finishIntro}/>}</div></LanguageContext.Provider>;
}

export default App;
