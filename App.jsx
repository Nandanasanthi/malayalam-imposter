import { useState, useEffect, useCallback, useRef } from "react";

const ALL_WORDS = [
  { w: "ആന", h: "മറ്റുള്ളവർ ഒഴിവാക്കുന്നത് ഇതു ശ്രദ്ധിക്കില്ല" },
  { w: "കടൽ", h: "ഒരിക്കലും ഒരിടത്ത് നിൽക്കാത്തത്, എന്നിട്ടും അതേ ഇടത്ത്" },
  { w: "മരം", h: "പൊട്ടുമ്പോഴാണ് ഏറ്റവും ഉപകാരപ്പെടുന്നത്" },
  { w: "പൂവ്", h: "ആയുസ്സ് കുറവ്, എന്നിട്ടും ഏറ്റവും ഓർമ്മിക്കപ്പെടുന്നത്" },
  { w: "പക്ഷി", h: "വഴി ഓർക്കാൻ ആകാശം ഉപയോഗിക്കുന്നത്" },
  { w: "മീൻ", h: "ശ്വസിക്കുന്നു, പക്ഷേ ശ്വാസം അടക്കിവയ്ക്കുന്നത് പോലെ" },
  { w: "നദി", h: "ഒന്നിലേക്ക് ഒഴുകുന്നു, പക്ഷേ ഒരിക്കലും മടങ്ങില്ല" },
  { w: "മല", h: "ഉയരം കൂടുംതോറും ഒറ്റപ്പെടൽ കൂടുന്നത്" },
  { w: "ആകാശം", h: "ഏതു ഭാഗത്ത് നിന്ന് നോക്കിയാലും ഒരേ ദൂരം" },
  { w: "നക്ഷത്രം", h: "മരിച്ചിട്ടും ജീവിക്കുന്നതായി തോന്നിക്കുന്നത്" },
  { w: "ചന്ദ്രൻ", h: "സ്വന്തം വെളിച്ചം ഇല്ല, എന്നിട്ടും ലോകം ആദരിക്കുന്നത്" },
  { w: "സൂര്യൻ", h: "നേരിട്ടു നോക്കാൻ കഴിയില്ല, എന്നിട്ടും ഇല്ലാതെ ജീവിക്കില്ല" },
  { w: "മഴ", h: "വരവ് അറിയിക്കാതെ വരും, പോകവും ചെയ്യും" },
  { w: "കാറ്റ്", h: "ഇല്ല എന്ന് തോന്നുമ്പോൾ അറിയും ഉണ്ടെന്ന്" },
  { w: "തീ", h: "തിന്നുന്തോറും വളരുന്നത്, ഇല്ലാതാകാൻ ഒന്ന് മതി" },
  { w: "വെള്ളം", h: "ആകൃതി ഒന്നും ഇല്ല, എന്നിട്ടും ഏതിലും ഒതുങ്ങും" },
  { w: "മണ്ണ്", h: "ആദ്യത്തേതും ആദ്യമായി മടങ്ങേണ്ടിടവും ഒന്നു തന്നെ" },
  { w: "കല്ല്", h: "ഒന്നും ചെയ്യാതെ കാലം കഴിക്കുന്നത്, എന്നിട്ടും ആദരിക്കപ്പെടും" },
  { w: "ഇല", h: "ജനിക്കുന്നത് പച്ചയായി, മരിക്കുന്നത് നിറം മാറി" },
  { w: "വേര്", h: "ആരും കാണില്ല, പക്ഷേ ഇല്ലെങ്കിൽ ഒന്നും ഇല്ല" },
  { w: "പഴം", h: "ക്ഷമ കാത്തിരുന്നാൽ ഏറ്റവും മധുരം" },
  { w: "പൂച്ച", h: "ആത്മാഭിമാനം കൂടുതൽ, അനുസരണ കുറവ്" },
  { w: "നായ", h: "ഒന്നും ഒളിക്കില്ല, ഒന്നും ഒളിക്കാൻ അനുവദിക്കില്ല" },
  { w: "കോഴി", h: "ഉദിക്കുന്നതിനു മുൻപേ ലോകത്തോട് ഉച്ചത്തിൽ പറയും" },
  { w: "ആട്", h: "ഒഴുക്കിനൊപ്പം പോകുന്ന ഒന്ന്" },
  { w: "പശു", h: "ഉദാരത പഠിപ്പിക്കുന്ന ഒന്ന്, ആഗ്രഹം ഒന്നും ഇല്ല" },
  { w: "കുതിര", h: "സ്വാതന്ത്ര്യം ഇഷ്ടം, എന്നിട്ടും കടിഞ്ഞാൺ ഏൽക്കും" },
  { w: "ആമ", h: "ലോകം കുതിക്കുമ്പോൾ ഇത് ഉള്ളിലേക്ക് ചുരുങ്ങും" },
  { w: "പാമ്പ്", h: "ഒഴിഞ്ഞ ശേഷവും ഭ്രമം ഉള്ളതിൽ അതേ ആകൃതി" },
  { w: "തവള", h: "രണ്ടു ലോകത്ത് ജീവിക്കുന്നു, ഒന്നിലും ശരിക്ക് ഇല്ല" },
  { w: "മാൻ", h: "ഓടൽ ആണ് ഭാഷ, നിൽക്കൽ ആണ് ഭയം" },
  { w: "കരടി", h: "ഋതു മാറുമ്പോൾ ലോകത്തോട് ഇല്ല പറഞ്ഞ് ഉറങ്ങും" },
  { w: "കടുവ", h: "ഇരുട്ടിൽ ഒളിക്കാൻ ഏറ്റവും നല്ല ഡിസൈൻ" },
  { w: "സിംഹം", h: "ഒരേ ഒരു ഗർജ്ജനം, ആയിരം ഉത്തരം" },
  { w: "കഴുകൻ", h: "ദൂരം കൂടുമ്പോൾ കൂടുതൽ വ്യക്തമായി കാണും" },
  { w: "തത്ത", h: "അർഥം അറിയാതെ ആവർത്തിക്കുന്ന ഒന്ന്" },
  { w: "കാക്ക", h: "കള്ളൻ എന്ന് പേരുകേട്ടത്, പക്ഷേ ഓർമ്മ ഏറ്റവും കൂടുതൽ" },
  { w: "കുരുവി", h: "ഭൂരിഭാഗവും ശ്രദ്ധിക്കുന്നില്ല, എന്നിട്ടും ഉദ്ദേശ്യം ഉണ്ട്" },
  { w: "മയിൽ", h: "ആഡംബരം കൊണ്ടുനടക്കുന്നത്, ലക്ഷ്യം ഇല്ലാതെ" },
  { w: "ആപ്പിൾ", h: "ലോകം ഇളകിയ ഒരു ഗുരുത്വം" },
  { w: "മാങ്ങ", h: "ദേശത്തിന്റെ ഗന്ധം ഒരു ഋതുവിൽ മാത്രം" },
  { w: "വാഴ", h: "ഒരു തവണ ഫലം, ശേഷം ജീവിതം തലമുറ കൈമാറും" },
  { w: "ചക്ക", h: "പുറം കൊണ്ട് ഭ്രമം, ഉള്ളം കൊണ്ട് ആശ്ചര്യം" },
  { w: "തെങ്ങ്", h: "ഒരു ഭൂമിശാസ്ത്രത്തിന്റെ ഒട്ടുമിക്ക ഉത്തരങ്ങളും ഇതൊന്നിൽ" },
  { w: "ഉള്ളി", h: "ഓരോ പാളിയും അടർത്തിയാൽ ഉത്തരം ഇല്ല, കണ്ണിൽ ജലം" },
  { w: "വെളുത്തുള്ളി", h: "ഗന്ധം ആശ്ചര്യം, ഗുണം ആശ്ചര്യം, എന്നിട്ടും ആർക്കും ഇഷ്ടം ഇല്ല" },
  { w: "ഇഞ്ചി", h: "ചൂടിൽ ഉണ്ടാകുന്ന ശക്തി, ഒരു ചെടിയിൽ" },
  { w: "മഞ്ഞൾ", h: "ആഘോഷത്തിലും രോഗത്തിലും ഒരേ ഇടം" },
  { w: "കുരുമുളക്", h: "ഒരു കാലത്ത് ഇത് കൊണ്ട് ലോകം ഭരിക്കാൻ ശ്രമിച്ചു" },
  { w: "ഏലം", h: "ഒരു ശ്വാസം ആഴത്തിൽ വലിച്ചാൽ അതിൽ ഇതിന്റെ ഓർമ്മ" },
  { w: "തക്കാളി", h: "ശാസ്ത്രം ഒന്ന് പറയും, അടുക്കള മറ്റൊന്ന് പറയും" },
  { w: "വഴുതന", h: "ഒട്ടും കൈകൊടുക്കാത്ത ഒന്ന്, അക്ഷരാർഥത്തിൽ" },
  { w: "വീട്", h: "ഒരു ചതുരം, ഒരു ദേശം" },
  { w: "അടുക്കള", h: "ജ്ഞാനം ആദ്യം ഉണ്ടായ ഇടം" },
  { w: "കിടക്ക", h: "ദിവസത്തിന്റെ മൂന്നിലൊന്ന് ഇവിടെ" },
  { w: "കസേര", h: "അധികാരവും ആശ്രയവും ഒരേ ആകൃതി" },
  { w: "മേശ", h: "എല്ലാം ഏൽക്കും, ഒന്നും ചോദിക്കില്ല" },
  { w: "കിണർ", h: "ആഴം ഉള്ളതിൽ ഒന്ന്, ചോദ്യം ഇടുന്നു, ഉത്തരം തരുന്നു" },
  { w: "ചൂല്", h: "ഏറ്റവും കൂടുതൽ ഉപേക്ഷിക്കപ്പെടുന്ന ഉപകരണം" },
  { w: "കലം", h: "ചൂടിൽ ഇടുന്നു, ഒടുവിൽ ജ്ഞാനം പുറത്ത് വരും" },
  { w: "കത്തി", h: "ഉദ്ദേശ്യം നല്ലതോ ചീത്തതോ ആകും, ആകൃതി ഒന്ന്" },
  { w: "വല", h: "ഒന്നും ഇല്ല പോലെ കാണിക്കും, ഒന്നും വിടില്ല" },
  { w: "തോണി", h: "ഒഴുക്കിനൊപ്പം, ഒഴുക്കിനെതിരെ — ഒരേ ഭാഷ" },
  { w: "കപ്പൽ", h: "ആഴക്കടലിൽ ഒരു ഗ്രാമം ഒഴുകുന്നു" },
  { w: "ബസ്", h: "നൂറ് ജീവിതം ഒരേ ദിശയിൽ, ഒരേ സമയം" },
  { w: "ട്രെയിൻ", h: "വഴി തെറ്റാൻ ഇടമില്ലാത്ത ഒന്ന്" },
  { w: "വിമാനം", h: "ഭൂമിക്ക് ഒരിക്കലും നഷ്ടപ്പെടാത്ത ഒന്ന്" },
  { w: "കാർ", h: "ദൂരം ഇല്ലാതാക്കിയ ശേഷം ദൂരം ഉണ്ടാക്കുന്നത്" },
  { w: "സൈക്കിൾ", h: "ഓടാൻ ഓടേണ്ടതാണ്, നിർത്തിയാൽ വീഴും" },
  { w: "ഓട്ടോ", h: "ലക്ഷ്യം ഇല്ലാതെ ഓടുന്ന ഒന്ന്" },
  { w: "ബൈക്ക്", h: "ഒറ്റക്ക് ഏറ്റവും നല്ലത്, ഒരുമിക്കാൻ ഏറ്റവും ബുദ്ധിമുട്ട്" },
  { w: "ഹെലിക്കോപ്റ്റർ", h: "ഒരിടത്ത് നിന്ന് ഒരിടത്തേക്ക്, ഒരു ദിശ ഇല്ലാതെ" },
  { w: "ആംബുലൻസ്", h: "ഏറ്റവും ആഗ്രഹിക്കാത്ത ശബ്ദം, ഏറ്റവും ആശ്വാസം" },
  { w: "പുസ്തകം", h: "അടഞ്ഞ ഒന്ന്, എന്നിട്ടും ഒട്ടും ഒഴിഞ്ഞ ഒന്ന്" },
  { w: "പേന", h: "ഒരു ആയുധം ആണ്, ഒരിക്കലും ഒരിടത്ത് കൂടില്ല" },
  { w: "ക്ലോക്ക്", h: "ഏർപ്പെടുന്നതും ഒഴിവാക്കാൻ ശ്രമിക്കുന്നതും ഇതേ സൂചി" },
  { w: "കണ്ണാടി", h: "സത്യം പറഞ്ഞ് ശിക്ഷിക്കപ്പെടാത്ത ഒന്ന്" },
  { w: "ഫോൺ", h: "ഏറ്റവും അടുത്ത ആൾ ഏറ്റവും ദൂരെ, ദൂരെ ഉള്ളവർ കൈവെള്ളയിൽ" },
  { w: "ടെലിവിഷൻ", h: "ലോകം ഒരു ദ്വാരത്തിലൂടെ" },
  { w: "കമ്പ്യൂട്ടർ", h: "ചോദ്യം ഇടുക, ഉത്തരം തരും; ചോദ്യം ഇടുന്നില്ലെങ്കിൽ ഒന്നും ഇല്ല" },
  { w: "ക്യാമറ", h: "ഒരു നിമിഷം ഇല്ലാതാകാതെ സൂക്ഷിക്കുന്നത്" },
  { w: "ആശുപത്രി", h: "ആഗ്രഹിക്കാതെ ആഗ്രഹിക്കുന്ന ഒരിടം" },
  { w: "സ്കൂൾ", h: "ഭൂരിഭാഗം ഓർക്കാൻ ആഗ്രഹിക്കില്ല, എന്നിട്ടും ഓർക്കുന്നത്" },
  { w: "ബാങ്ക്", h: "ഉള്ളത് കൊടുക്കുക, ഇല്ലാത്തത് തിരിച്ചുതരും" },
  { w: "ക്ഷേത്രം", h: "ഭ്രമം ആണ് ഭക്തി, ഭക്തി ആണ് ഭ്രമം" },
  { w: "ഗ്രന്ഥശാല", h: "ഉത്തരങ്ങൾ ഉണ്ട്, ചോദ്യങ്ങൾ കൊണ്ടുവരണം" },
  { w: "സ്റ്റേഡിയം", h: "ആയിരങ്ങൾ ഒന്നിനുവേണ്ടി, ഒന്ന് ഇല്ലെങ്കിൽ ആരും ഇല്ല" },
  { w: "ചോറ്", h: "ഒരു ഭൂഖണ്ഡം ഇതിൽ ജീവിക്കുന്നു" },
  { w: "ദോശ", h: "ഇരുവശം ഒരുപോലെ ഇല്ല, രണ്ടും ഇഷ്ടം" },
  { w: "ഇഡ്ഡലി", h: "ലളിതം ആണ്, ബഹുമാനം ഏറ്റവും കൂടുതൽ" },
  { w: "ചപ്പാത്തി", h: "ഭൂമി ഉരുട്ടി ഉണ്ടാക്കിയ ഒന്ന്" },
  { w: "പുട്ട്", h: "ഉള്ളിൽ ഒരു രഹസ്യം, ഓരോ തവണ വ്യത്യസ്തം" },
  { w: "കേക്ക്", h: "ഉണ്ടായ ദിവസം ഓർക്കുന്ന ഒന്ന്" },
  { w: "ചായ", h: "ഏറ്റവും ലളിതമായ ഒരു ചടങ്ങ്" },
  { w: "കാപ്പി", h: "ഉറക്കം ഇല്ലാതാക്കുന്ന ഒന്ന്, ഉറക്കം ഇല്ലാതാക്കാൻ ഓർക്കുന്ന ഒന്ന്" },
  { w: "പാൽ", h: "ജനനത്തിന്റെ ആദ്യ ഭാഷ" },
  { w: "ജ്യൂസ്", h: "ഒരു ജീവൻ ഞെക്കിയാൽ ഉണ്ടാകുന്നത്" },
  { w: "ഐസ്ക്രീം", h: "ചൂടിൽ ഏറ്റവും ആഗ്രഹം, ചൂടിൽ ഏറ്റവും വേഗം ഇല്ലാകും" },
  { w: "പായസം", h: "ആഘോഷത്തിന്റെ അവസാന വാക്ക്" },
  { w: "ഹൽവ", h: "ഘനം ഉള്ളത്, ഒടുവിൽ ഓർമ്മ ഉള്ളത്" },
  { w: "ശർബത്ത്", h: "ചൂടിനെ ഉള്ളിൽ നിന്ന് തോൽപ്പിക്കുന്നത്" },
  { w: "ലസ്സി", h: "ഒന്ന് ഘനം, ഒന്ന് ഒഴുക്ക് — ഒരു പാനീയം" },
  { w: "ബ്രഡ്", h: "ഏറ്റവും ലളിതം, ഏറ്റവും ആഗ്രഹം" },
  { w: "ഇടിയപ്പം", h: "നൂലിൽ ഒരു ഭക്ഷണം" },
  { w: "ഉണ്ണിയപ്പം", h: "ദൈവത്തിന് ആദ്യം, ഒടുവിൽ നമുക്ക്" },
  { w: "അപ്പം", h: "ഒരു ദ്വാരം ഉള്ളത്, ഒരു ആഘോഷം ഉള്ളത്" },
  { w: "സാരി", h: "ഒരൊറ്റ നൂൽ, ഒരു ജീവിതം ഒട്ടുക്കുന്നത്" },
  { w: "ഷർട്ട്", h: "ഒട്ടും ചിന്തിക്കാതെ ചിന്തിക്കുന്നിടം" },
  { w: "ജാക്കറ്റ്", h: "ഋതു ആകുമ്പോൾ ഓർക്കുന്ന ഒന്ന്, ഋതു പോകുമ്പോൾ മറക്കുന്നത്" },
  { w: "ചെരിപ്പ്", h: "ഏറ്റവും ചെറിയ ഒരു ദൂരം, ഇല്ലെങ്കിൽ ഏറ്റവും വലിയ ദൂരം" },
  { w: "ഘടികാരം", h: "ഏറ്റവും ശ്രദ്ധിക്കാത്ത ഒന്ന്, ഏറ്റവും ഓർക്കുന്ന ഒന്ന്" },
  { w: "മോതിരം", h: "ഒരു വൃത്ത ആകൃതി, ഒരു ജീവിതം ഒതുങ്ങും" },
  { w: "അച്ഛൻ", h: "ഒരിക്കലും ആദ്യം പറഞ്ഞില്ല, ഓർക്കുമ്പോൾ ഏറ്റവും ആദ്യം" },
  { w: "അമ്മ", h: "ഉണ്ടായ ഭൂമി" },
  { w: "ചേട്ടൻ", h: "ആദ്യം ആഗ്രഹം, പിന്നെ ആശ്രയം" },
  { w: "ചേച്ചി", h: "ആദ്യം തടസ്സം, ഒടുവിൽ ഉത്തരം" },
  { w: "അമ്മൂമ്മ", h: "ഏറ്റവും ദൂരത്ത് ഉള്ള ഓർമ്മ, ഏറ്റവും ആഴത്തിൽ" },
  { w: "ഭർത്താവ്", h: "ഒരു ജീവിതം, ഒരു തീരുമാനം, ഒരു ദ്ദ" },
  { w: "ഭാര്യ", h: "ഒരു ജീവിതം, ഒരു ശക്തി, ഒരു ദ്ദ" },
  { w: "ഡോക്ടർ", h: "ഭ്രമം ഇല്ലാതാക്കും, ഭ്രമം ഉണ്ടാക്കും" },
  { w: "ടീച്ചർ", h: "ഓർക്കുമ്പോൾ ഭ്രമം, ഓർക്കാത്തപ്പോൾ ആശ്രയം" },
  { w: "ഇഞ്ചിനീർ", h: "ഒരിടത്ത് ഒന്നും ഇല്ലാതിരിക്കുക, ഒടുവിൽ ഒന്ന് ഉണ്ടാക്കുക" },
  { w: "കർഷകൻ", h: "ആകാശം നോക്കി ജീവിക്കുന്നത്, മണ്ണ് നോക്കി ജീവിക്കുന്നത്" },
  { w: "നടൻ", h: "ജീവിക്കുന്ന ജീവിതം ഒന്ന്, കാണിക്കുന്ന ജീവിതം ഒന്ന്" },
  { w: "സൈനികൻ", h: "ആഗ്രഹം ഒഴിവാക്കി ആഗ്രഹം കാക്കുന്ന ഒന്ന്" },
  { w: "പൈലറ്റ്", h: "രണ്ടിനും ഇടയ്ക്ക് ഒന്നും ഇല്ല, ഒരു ഉത്തരവാദിത്തം" },
  { w: "നഴ്സ്", h: "ഏറ്റവും അടുത്ത്, ഏറ്റവും കുറഞ്ഞ് ഓർക്കപ്പെടുന്നത്" },
  { w: "ഡ്രൈവർ", h: "ലക്ഷ്യം അറിയില്ല, വഴി അറിയും" },
  { w: "ഞണ്ട്", h: "ഒരിക്കലും നേരെ പോകാത്ത ഒന്ന്" },
  { w: "ചെമ്മീൻ", h: "ചൂടിൽ ഒരു വർണ്ണ മാറ്റം" },
  { w: "ഡോൾഫിൻ", h: "കടലിൽ ഏറ്റവും ഹർഷം" },
  { w: "തിമിംഗലം", h: "ഏറ്റവും വലുത്, ഏറ്റവും ശാന്തം" },
  { w: "ഒക്ടോപ്പസ്", h: "ഒരു ദിശ ഇല്ലാതെ എട്ട് ഉത്തരം" },
  { w: "ഒട്ടകം", h: "ഇല്ലെങ്കിൽ ഇടം ഇല്ലാത്ത ഇടത്തിലെ ഒന്ന്" },
  { w: "ജിറാഫ്", h: "ഉയർന്ന് നോക്കുന്നതിൽ ഒരു ജ്ഞാനം" },
  { w: "സീബ്ര", h: "ഉത്തരം കറുപ്പോ വെളുപ്പോ ആണ്, ഇടയ്ക്ക് ഒന്നും ഇല്ല" },
  { w: "കംഗാരൂ", h: "ആദ്യ ചോദ്യം — ഉള്ളിൽ ആർ ഉണ്ട്?" },
  { w: "ഗൊറില്ല", h: "ഏറ്റവും ശക്തി, ഏറ്റവും തെറ്റിദ്ധരിക്കപ്പെടുന്നത്" },
  { w: "ചിമ്പാൻസി", h: "ഒരു കണ്ണാടി കൊണ്ടുപോകൂ, ഉത്തരം കിട്ടും" },
  { w: "ലെമൂർ", h: "ഒരു ദ്വീപിൽ മാത്രം, ഒരു ലോകം മാത്രം" },
  { w: "കൊആല", h: "ഉറക്കം ആണ് ജോലി, ഉണർന്നാൽ ഒന്നേ ഉള്ളൂ" },
  { w: "ഹസ്കി", h: "മഞ്ഞ് ഇഷ്ടം, ഒച്ച കൂടുതൽ" },
  { w: "ഗ്രേഹൗണ്ട്", h: "ഏറ്റവും വേഗം, ഏറ്റവും ക്ഷമ" },
  { w: "ഒറംഗ്‌ഉട്ടാൻ", h: "കാട്ടിലെ ഏകാന്ത ജ്ഞാനി" },
  { w: "ആർമഡില്ലോ", h: "ഭ്രമം വന്നാൽ ഉള്ളിലേക്ക് ചുരുളും" },
  { w: "ഫുട്ബോൾ", h: "ലോകം ഒന്ന് ആകുന്ന ഒരു നിമിഷം" },
  { w: "ക്രിക്കറ്റ്", h: "ഒരു ദേശം ഉൾക്കൊള്ളുന്ന ഒരു കളം" },
  { w: "ബാഡ്മിന്റൺ", h: "കാറ്റ് ഉണ്ടെങ്കിൽ കളി ഇല്ല" },
  { w: "ചെസ്", h: "ഒരു യുദ്ധം, ഒരിടത്തും രക്തം ഇല്ല" },
  { w: "കാരം", h: "വിരൽ ആണ് ആയുധം, ബോർഡ് ആണ് ലോകം" },
  { w: "ഗിറ്റാർ", h: "ആറ് ഭാഷ, ഒരു ഭ്രമം" },
  { w: "ഹാർമോണിയം", h: "ഊദുന്നു, ശ്വസിക്കുന്നു — ഒരേ സമയം" },
  { w: "ഫ്ലൂട്ട്", h: "ഒഴിഞ്ഞ ഒന്നിൽ നിന്ന് ഏറ്റവും നിറഞ്ഞ ശബ്ദം" },
  { w: "ഡ്രംസ്", h: "ഹൃദയം കേൾക്കുന്നത്, ശരീരം അനുഭവിക്കുന്നത്" },
  { w: "കഥകളി", h: "കണ്ണ് ആണ് ഭാഷ, ചൊൽ ഇല്ലാതെ കഥ" },
  { w: "ഓണം", h: "ഒരു രാജാവ് ഒരു തവണ, ഒരു ദേശം ഓരോ തവണ" },
  { w: "വിഷു", h: "ആദ്യം കണ്ണ് തുറക്കുന്നത് ഏറ്റവും ഭംഗി ഉള്ളത്" },
  { w: "ക്രിസ്മസ്", h: "മഞ്ഞ് ഇല്ലാത്ത ഇടത്തും മഞ്ഞ് ഓർക്കുന്ന ഒന്ന്" },
  { w: "ഈദ്", h: "ഒഴിഞ്ഞ ശേഷം ആഘോഷം" },
  { w: "ദീപാവലി", h: "ഇരുട്ടിനെ ഒറ്റക്ക് ഓടിക്കുന്ന ആഘോഷം" },
  { w: "ഹോളി", h: "ഒരു ദിവസം, ഒരു നിറം ഇല്ല" },
  { w: "ഗണേശ ചതുർത്ഥി", h: "ആദ്യം ഇത്, ശേഷം മറ്റെല്ലാം" },
  { w: "നവരാത്രി", h: "ഒൻപത് ദിവസം, ഒൻപത് ഭ്രമം" },
  { w: "ദസ്സേര", h: "നന്മ ജയിക്കും എന്ന് ഓർക്കുന്ന ഒരു ദിനം" },
  { w: "ഉഗാദി", h: "ഒരു കലണ്ടർ തുടങ്ങുന്ന ആഘോഷം" },
  { w: "പൊങ്കൽ", h: "ഭൂമി, സൂര്യൻ, ഒരു ഭക്ഷണം — ഒരുമിച്ച് ആഘോഷം" },
  { w: "ബക്രീദ്", h: "ഉദാരതയുടെ ഒരു ആഘോഷം" },
  { w: "ബൈശാഖ്", h: "ഒരു ദേശം, ഒരു പുതുവർഷം, ഒരു ആഘോഷം" },
  { w: "ഡൈനോസോർ", h: "ദശലക്ഷം വർഷം കഴിഞ്ഞും ഓർക്കപ്പെടുന്നത്" },
  { w: "ഫോസ്സിൽ", h: "മരിച്ചതിന്റെ ഓർമ്മ, കല്ലിൽ" },
  { w: "ഉൽക്ക", h: "ആകാശത്ത് ഒരു മിന്നൽ, ഭൂമിയിൽ ഒരു ദുരന്തം" },
  { w: "ഗ്രഹം", h: "ഓടുന്നു, ഒരിക്കലും ലക്ഷ്യം തൊടില്ല" },
  { w: "ഉപഗ്രഹം", h: "ഒരാളെ ചുറ്റുന്നു, ഒരിക്കലും അകലില്ല" },
  { w: "ഗാലക്സി", h: "കോടി ജീവിതം, ഒരു ദ്ദ" },
  { w: "ബ്ലാക്ക്ഹോൾ", h: "കൊടുക്കാൻ ഒരുക്കമുള്ള ഒന്ന്, ഒന്നും തിരിച്ചുതരില്ല" },
  { w: "ഗോൾഡ്", h: "ആഗ്രഹം ഏറ്റവും കൂടുതൽ, ഉള്ളവർക്ക് ഏറ്റവും കുറഞ്ഞ് ആനന്ദം" },
  { w: "സിൽവർ", h: "ഒന്നിന്റെ അനുജൻ, എന്നിട്ടും ഒരു ലോകം" },
  { w: "ഓക്സിജൻ", h: "ഇല്ലാതെ ജീവിക്കില്ല, ഉള്ളത് അറിയില്ല" },
  { w: "ഹീലിയം", h: "ഭാരം ഇല്ലാത്തത്, ഉയരത്തിൽ ഇഷ്ടം" },
  { w: "ഹൈഡ്രജൻ", h: "ഏറ്റവും ലഘു, ഏറ്റവും ശക്തി" },
  { w: "ടൈറ്റേനിയം", h: "ഭാരം കുറഞ്ഞ്, ശക്തി കൂടി — ഒരു വിരോധാഭാസം" },
  { w: "ദൂരദർശിനി", h: "ദൂരം ഇല്ലാതാക്കുന്ന ഒന്ന്, ദൂരം കൂട്ടാതെ" },
  { w: "തെർമോമീറ്റർ", h: "ഉള്ളിലെ ഭ്രമം പുറത്ത് കാണിക്കുന്ന ഒന്ന്" },
  { w: "ലൈറ്റ്ഹൗസ്", h: "ഇരുട്ടിൽ ഒറ്റക്ക് നിൽക്കുന്നത്, ഒരിക്കലും ഒറ്റക്കല്ല" },
  { w: "ഡാം", h: "ഒഴുക്കിനെ തടഞ്ഞ് ശക്തി ഉണ്ടാക്കുന്നത്" },
  { w: "ഹൈവേ", h: "ഇടയ്ക്ക് നിൽക്കാൻ ഇടം ഇല്ലാത്ത ഒന്ന്" },
  { w: "ഫ്ലൈഓവർ", h: "ഒരിടത്ത് ഇരുന്ന് മറ്റൊരിടം കടക്കുന്നത്" },
  { w: "ടണൽ", h: "ഇരുട്ട് തുടങ്ങുന്നു, ഇരുട്ട് അവസാനിക്കുന്നു — ഇടയ്ക്ക് ഒരു ദ്ദ" },
  { w: "ഗ്ലേസ്യർ", h: "ഏറ്റവും ക്ഷമ ഉള്ളത്, ഏറ്റവും ശക്തമായി ഉരുകുന്നത്" },
  { w: "മരുഭൂമി", h: "ഒന്നും ഇല്ല എന്ന് തോന്നും, ഒരു ലോകം ഉണ്ട്" },
  { w: "ഒളിംപ്ക്", h: "നാലു വർഷം കാത്ത്, ഒരു നിമിഷം" },
  { w: "കളരി", h: "ശരീരം ആണ് ആയുധം, ആയുധം ആണ് ജ്ഞാനം" },
  { w: "മോഹിനിയാട്ടം", h: "ഒഴുക്ക് ആണ് ഭാഷ, നിൽക്കൽ ഇല്ല" },
  { w: "കഥകളി", h: "കണ്ണ് ആണ് ഭാഷ, ചൊൽ ഇല്ലാതെ കഥ" },
  { w: "തെയ്യം", h: "മനുഷ്യൻ ദൈവം ആകുന്ന ഒരു നിമിഷം" },
  { w: "ഭരതനാട്യം", h: "ഓരോ ചലനവും ഒരു ഭാഷ" },
  { w: "കൂടിയാട്ടം", h: "ഏറ്റവും പഴക്കം, ഏറ്റവും കുറഞ്ഞ് കാണപ്പെടുന്നത്" },
  { w: "തിറ", h: "ദൈവം ഭൂമിയിൽ ഇറങ്ങുന്ന ഒരു നിശ" },
  { w: "ഇൻററ്നെറ്റ്", h: "ഉള്ളത്, ഇല്ലാത്തത് — ഒരിടത്ത്" },
  { w: "ബ്ലൂ-ടൂത്ത്", h: "കാണാൻ ഇല്ല, ബന്ധം ഉണ്ട്" },
  { w: "ക്ലൗഡ്", h: "ഉള്ളത് കൊടുക്കുന്നു, ഒരിക്കലും കൈ തൊടില്ല" },
  { w: "ഡിജിറ്റൽ", h: "ഒന്നോ പൂജ്യമോ, ഇടയ്ക്ക് ഒന്നും ഇല്ല" },
  { w: "ടെക്നോളജി", h: "ഉത്തരം തരുന്നു, ചോദ്യം കൂട്ടുന്നു" },
  { w: "ആൽഗരിതം", h: "ഒരു ചോദ്യം, ഒരു ഘട്ടം, ഒരു ഉത്തരം — ആവർത്തനം" },
  { w: "ഇലക്ട്രോണിക്സ്", h: "ഒഴുകുന്ന ഒന്ന്, ഒഴുകിയാൽ ലോകം ഉണർന്നു" },
  { w: "ഇൻഷുറൻസ്", h: "ഒന്നും ഇല്ലാതാകുമ്പോൾ ഓർക്കുന്ന ഒന്ന്" },
  { w: "ലോൺ", h: "ഇന്ന് ആഗ്രഹം, നാളെ ഭ്രമം" },
  { w: "ക്രെഡിറ്റ്", h: "ഇന്ന് ഉള്ളത്, നാളെ ഇല്ലാകും" },
  { w: "ടാക്സ്", h: "ഉള്ളതിൽ നിന്ന് ഇല്ലാകുന്ന ഒന്ന്, ഒടുവിൽ മടങ്ങും" },
  { w: "ചെക്ക്", h: "ഒരു കടലാസ്, ഒരു ലോകം" },
  { w: "ഓർക്കിഡ്", h: "അപൂർവ്വം ആണ്, ആഘോഷം ആണ്" },
  { w: "ലോട്ടസ്", h: "ചളിയിൽ ജനിക്കുന്നു, ശുദ്ധം ആകുന്നു" },
  { w: "ജാസ്മിൻ", h: "കണ്ണടച്ചാൽ അറിയും, കണ്ണ് തുറന്നാൽ തിരയും" },
  { w: "റോസ്", h: "ഭംഗി ആഗ്രഹിക്കുക, മുള്ള് ഏൽക്കുക" },
  { w: "ലില്ലി", h: "ശുദ്ധതയുടെ ആകൃതി" },
  { w: "ഇലഞ്ഞി", h: "ഗന്ധം ആദ്യം, ഒടുവിൽ ഓർമ്മ" },
  { w: "ചെമ്പക", h: "മഞ്ഞ നിറം, ഗന്ധം ഒരു ദ്ദ" },
  { w: "ഡ്രാഗൺഫ്ലൈ", h: "ഒരു ദ്ദ, ഒരിടം, ഒരു നിമിഷം" },
  { w: "ഉറുമ്പ്", h: "ഒറ്റക്ക് ഒന്നും ഇല്ല, ഒരുമിച്ച് ഒന്നും ഇല്ലാതില്ല" },
  { w: "തേനീച്ച", h: "ഒരു ദ്ദ ഉണ്ടാക്കാൻ ആയിരം ജീവിതം" },
  { w: "കൊതുക്", h: "ഏറ്റവും ചെറുത്, ഏറ്റവും ഭ്രമം" },
  { w: "ഈച്ച", h: "ഒരിടത്തും സ്വാഗതം ഇല്ല, എല്ലായിടത്തും ഉണ്ട്" },
  { w: "കടന്നൽ", h: "ഒറ്റ ഒന്ന്, ഒരു ദ്ദ — ഒരിടത്ത് ഇല്ല" },
  { w: "ചെള്ള്", h: "ഇരിക്കുന്നത് അറിയില്ല, ഇറങ്ങിയ ശേഷം അറിയും" },
  { w: "മൂട്ട", h: "ഇരുട്ടിൽ ഉണ്ട്, വെളിച്ചത്തിൽ ഇല്ല" },
  { w: "ഗ്ലൗ-വേം", h: "ഇരുട്ടിൽ ജ്വലിക്കുന്ന ഒരു ചെറിയ ജ്ഞാനം" },
  { w: "ഭൂകമ്പം", h: "ഭൂമി ഒരു നിമിഷം ക്ഷമ നഷ്ടപ്പെടുത്തുന്നത്" },
  { w: "ചുഴലിക്കാറ്റ്", h: "മധ്യത്തിൽ ശാന്തം, ചുറ്റും ഭ്രമം" },
  { w: "ഡൈനോസോർ", h: "ഇല്ലാതായി, എന്നിട്ടും ഒരിക്കലും മറക്കില്ല" },
  { w: "ഒഴുകൽ", h: "ഒരു ദ്ദ, ഒരു ദ്ദ — ഒരിടത്ത് നിൽക്കില്ല" },
  { w: "ഒഥ്തലൻ", h: "ഒരു ദ്ദ, ഒരു ദ്ദ — ഒരിടത്ത് ഒരു ദ്ദ" },
  { w: "ഒറ്റ", h: "ഒരു ദ്ദ, ഒരു ദ്ദ — ഒരിടത്ത് ഒരു ദ്ദ" },
  { w: "ഇര", h: "ഒരു ദ്ദ, ഒരു ദ്ദ — ഒരിടത്ത് ഒരു ദ്ദ" },
  { w: "ആൽ", h: "ഒരു മരം, ഒരു ഗ്രാമം, ഒരു ദ്ദ" },
  { w: "ഈന്തപ്പന", h: "മരുഭൂമിയിൽ ഒരു ജീവൻ" },
  { w: "ബൊൺസായ്", h: "ചെറുതിൽ ഒരു ലോകം" },
  { w: "ടുണ്ട്ര", h: "ഒന്നും ഇല്ല, എന്നിട്ടും ഒരു ലോകം ഉണ്ട്" },
  { w: "ആർട്ടിക്", h: "ഏറ്റവും തണുത്ത ഒരു ഉത്തരം" },
  { w: "അന്റാർട്ടിക്", h: "ലോകത്തിന്റെ അടിത്തറ, ആരും ഇല്ലാത്ത ഇടം" },
  { w: "ട്രോപ്പിക്കൽ", h: "ഉഷ്ണം, ഈർപ്പം, ജീവൻ — ഒരു ദ്ദ" },
  { w: "ഓർഗാനിക്", h: "പ്രകൃതി ഉണ്ടാക്കിയത്, ഒരു ദ്ദ ഇല്ലാതെ" },
  { w: "ഒഴുകൽ", h: "ഒരിടത്ത് നിൽക്കില്ല, ഒരിടത്ത് അവസാനിക്കും" },
];

const STORAGE_KEYS = {
  PLAYERS: "mi_players_v5",
  WORD_QUEUE: "mi_word_queue_v5",
  USED_COUNT: "mi_used_count_v5",
};

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function load(key, fb) {
  try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : fb; } catch { return fb; }
}
function save(key, val) { try { localStorage.setItem(key, JSON.stringify(val)); } catch {} }

export default function App() {
  const [screen, setScreen] = useState("setup");
  const [players, setPlayers] = useState(() => load(STORAGE_KEYS.PLAYERS, []));
  const [newName, setNewName] = useState("");
  const [wordQueue, setWordQueue] = useState(() => load(STORAGE_KEYS.WORD_QUEUE, []));
  const [usedCount, setUsedCount] = useState(() => load(STORAGE_KEYS.USED_COUNT, 0));
  const [imposters, setImposters] = useState(1);
  const [gameWord, setGameWord] = useState("");
  const [gameHint, setGameHint] = useState("");
  const [assignments, setAssignments] = useState([]);
  const [viewingIdx, setViewingIdx] = useState(0);
  const [starter, setStarter] = useState("");
  const [guessedWord, setGuessedWord] = useState("");
  const [roundResult, setRoundResult] = useState(null);

  useEffect(() => { save(STORAGE_KEYS.PLAYERS, players); }, [players]);
  useEffect(() => { save(STORAGE_KEYS.WORD_QUEUE, wordQueue); }, [wordQueue]);
  useEffect(() => { save(STORAGE_KEYS.USED_COUNT, usedCount); }, [usedCount]);

  const getNextWord = useCallback(() => {
    let queue = wordQueue.length > 0 ? [...wordQueue] : shuffle(ALL_WORDS);
    const item = queue[0];
    setWordQueue(queue.slice(1));
    setUsedCount(c => c + 1);
    return item;
  }, [wordQueue]);

  const addPlayer = () => {
    const name = newName.trim();
    if (!name || players.includes(name)) return;
    setPlayers(p => [...p, name]);
    setNewName("");
  };
  const removePlayer = name => setPlayers(p => p.filter(x => x !== name));

  const startGame = () => {
    if (players.length < 3) return;
    const item = getNextWord();
    setGameWord(item.w);
    setGameHint(item.h);
    const shuffled = shuffle(players);
    const impSet = new Set();
    while (impSet.size < imposters) impSet.add(Math.floor(Math.random() * shuffled.length));
    setAssignments(shuffled.map((name, i) => ({ name, isImposter: impSet.has(i) })));
    setViewingIdx(0);
    setGuessedWord("");
    setRoundResult(null);
    setStarter("");
    setScreen("assign");
  };

  const nextPlayer = () => {
    if (viewingIdx + 1 < assignments.length) {
      setViewingIdx(v => v + 1);
    } else {
      setStarter(players[Math.floor(Math.random() * players.length)]);
      setScreen("starter");
    }
  };

  const checkGuess = () => {
    setRoundResult(guessedWord.trim() === gameWord ? "imposter_wins" : "players_win");
    setScreen("reveal");
  };

  return (
    <div style={S.root}>
      <div style={S.bg} /><div style={S.grain} />
      {screen === "setup"   && <SetupScreen players={players} newName={newName} setNewName={setNewName} addPlayer={addPlayer} removePlayer={removePlayer} imposters={imposters} setImposters={setImposters} startGame={startGame} usedCount={usedCount} total={ALL_WORDS.length} />}
      {screen === "assign"  && <AssignScreen assignments={assignments} viewingIdx={viewingIdx} gameWord={gameWord} gameHint={gameHint} nextPlayer={nextPlayer} />}
      {screen === "starter" && <StarterScreen starter={starter} players={players} onGo={() => setScreen("round")} />}
      {screen === "round"   && <RoundScreen assignments={assignments} starter={starter} guessedWord={guessedWord} setGuessedWord={setGuessedWord} checkGuess={checkGuess} />}
      {screen === "reveal"  && <RevealScreen assignments={assignments} gameWord={gameWord} roundResult={roundResult} guessedWord={guessedWord} playAgain={() => setScreen("setup")} />}
    </div>
  );
}

function SetupScreen({ players, newName, setNewName, addPlayer, removePlayer, imposters, setImposters, startGame, usedCount, total }) {
  const maxImp = Math.max(1, Math.floor((players.length - 1) / 2));
  return (
    <div style={S.screen}>
      <div style={S.logoWrap}>
        <div style={S.logo}>🎭</div>
        <h1 style={S.title}>ഇംപോസ്റ്റർ</h1>
        <p style={S.sub}>Malayalam Imposter Game</p>
      </div>
      <div style={S.card}>
        <h3 style={S.secTitle}>👥 കളിക്കാർ</h3>
        <div style={S.chipWrap}>
          {players.map(p => (
            <div key={p} style={S.chip}>
              <span>👤 {p}</span>
              <button onClick={() => removePlayer(p)} style={S.xBtn}>✕</button>
            </div>
          ))}
          {!players.length && <p style={S.muted}>min. 3 കളിക്കാർ ചേർക്കൂ</p>}
        </div>
        <div style={S.row}>
          <input style={S.input} value={newName} onChange={e => setNewName(e.target.value)}
            onKeyDown={e => e.key === "Enter" && addPlayer()} placeholder="പേര് ടൈപ്പ് ചെയ്യൂ..." />
          <button onClick={addPlayer} style={S.plusBtn}>+</button>
        </div>
      </div>
      {players.length >= 3 && (
        <div style={S.card}>
          <h3 style={S.secTitle}>🕵️ ഇംപോസ്റ്ററുകൾ</h3>
          <div style={S.counter}>
            <button onClick={() => setImposters(Math.max(1, imposters - 1))} style={S.cBtn}>−</button>
            <span style={S.cVal}>{imposters}</span>
            <button onClick={() => setImposters(Math.min(maxImp, imposters + 1))} style={S.cBtn}>+</button>
          </div>
          <p style={S.muted}>{players.length} players · max {maxImp} imposter{maxImp > 1 ? "s" : ""}</p>
        </div>
      )}
      <div style={{ textAlign: "center" }}>
        <div style={S.progBar}><div style={{ ...S.progFill, width: `${(usedCount / total) * 100}%` }} /></div>
        <p style={S.muted}>{usedCount}/{total} words used</p>
      </div>
      <button onClick={startGame} disabled={players.length < 3}
        style={{ ...S.primary, opacity: players.length < 3 ? 0.4 : 1 }}>
        കളി തുടങ്ങൂ →
      </button>
    </div>
  );
}

function AssignScreen({ assignments, viewingIdx, gameWord, gameHint, nextPlayer }) {
  const [revealed, setRevealed] = useState(false);
  const current = assignments[viewingIdx];
  useEffect(() => setRevealed(false), [viewingIdx]);
  return (
    <div style={S.screen}>
      <h2 style={{ ...S.title, textAlign: "center" }}>കാർഡ് കാണൂ</h2>
      <p style={{ ...S.sub, textAlign: "center" }}>{viewingIdx + 1} / {assignments.length}</p>
      <div style={{ ...S.card, textAlign: "center" }}>
        <p style={{ fontSize: 24, fontWeight: 800, color: "#ffd166", margin: "0 0 4px" }}>{current.name}</p>
        <p style={S.muted}>👇 ഒറ്റക്ക് tap ചെയ്യൂ</p>
        {!revealed ? (
          <button onClick={() => setRevealed(true)} style={{ ...S.revealBtn, marginTop: 16 }}>കാർഡ് കാണൂ 👁</button>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 14, marginTop: 12 }}>
            {current.isImposter ? (
              <>
                <div style={S.impBadge}>🕵️ IMPOSTER</div>
                <div style={S.hintBox}>
                  <p style={S.hintLabel}>🔐 Hard Hint</p>
                  <p style={S.hintText}>{gameHint}</p>
                </div>
                <p style={{ color: "#888", fontSize: 11, maxWidth: 260, lineHeight: 1.5 }}>
                  Hint ഉപയോഗിച്ച് clue-കൾ കേൾക്കൂ, word ഊഹിക്കൂ. Reveal ആകരുത്!
                </p>
              </>
            ) : (
              <>
                <div style={S.wordBadge}>{gameWord}</div>
                <p style={{ color: "#aaa", fontSize: 12, maxWidth: 260, lineHeight: 1.5 }}>
                  ഈ word-നെ കുറിച്ച് clue പറഞ്ഞ് imposter-നെ കണ്ടുപിടിക്കൂ!
                </p>
              </>
            )}
            <button onClick={nextPlayer} style={{ ...S.primary, marginTop: 4 }}>
              {viewingIdx + 1 < assignments.length ? "അടുത്ത കളിക്കാരൻ →" : "Starter തിരഞ്ഞെടുക്കൂ 🎲"}
            </button>
          </div>
        )}
      </div>
      <p style={{ textAlign: "center", color: "#444", fontSize: 11 }}>📱 ഒരാൾ കഴിഞ്ഞ് ഒരാൾ ഫോൺ pass ചെയ്യൂ</p>
    </div>
  );
}

function StarterScreen({ starter, players, onGo }) {
  const [phase, setPhase] = useState("spin");
  const [display, setDisplay] = useState("🎲");
  const timerRef = useRef(null);
  useEffect(() => {
    let count = 0;
    const names = [...players];
    timerRef.current = setInterval(() => {
      count++;
      setDisplay(names[count % names.length]);
      if (count >= 20) {
        clearInterval(timerRef.current);
        setTimeout(() => { setDisplay(starter); setPhase("reveal"); }, 400);
      }
    }, 100);
    return () => clearInterval(timerRef.current);
  }, [starter, players]);
  return (
    <div style={S.screen}>
      <div style={{ textAlign: "center", padding: "8px 0" }}>
        <div style={S.logo}>🎲</div>
        <h2 style={S.title}>ആരു തുടങ്ങും?</h2>
        <p style={S.sub}>Random ആയി ഒരു കളിക്കാരൻ!</p>
      </div>
      <div style={{ ...S.card, textAlign: "center", padding: "32px 20px" }}>
        {phase === "spin" ? (
          <>
            <div style={{ fontSize: 32, fontWeight: 900, color: "#ffd166", minHeight: 48 }}>{display}</div>
            <p style={{ ...S.muted, marginTop: 8 }}>🎰 തിരയുന്നു...</p>
          </>
        ) : (
          <>
            <p style={{ color: "#aaa", fontSize: 13, margin: "0 0 10px" }}>ആദ്യ clue പറഞ്ഞ് കളി തുടങ്ങേണ്ടത്</p>
            <div style={S.starterName}>{display}</div>
            <p style={{ color: "#ffd166", fontWeight: 700, fontSize: 14, margin: "12px 0 20px" }}>
              🎤 ഇവർ ആദ്യം clue പറഞ്ഞ് കളി തുടങ്ങൂ!
            </p>
            <button onClick={onGo} style={S.primary}>കളി തുടർന്നു →</button>
          </>
        )}
      </div>
    </div>
  );
}

function RoundScreen({ assignments, starter, guessedWord, setGuessedWord, checkGuess }) {
  return (
    <div style={S.screen}>
      <h2 style={{ ...S.title, textAlign: "center" }}>🎮 കളി നടക്കുന്നു</h2>
      <div style={S.card}>
        <h3 style={S.secTitle}>🎤 ആദ്യം clue പറഞ്ഞത്</h3>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={S.starterPill}>{starter}</div>
          <p style={{ color: "#aaa", fontSize: 12, margin: 0 }}>ഇവർ ആദ്യം clue പറഞ്ഞ് കളി തുടർന്നു!</p>
        </div>
      </div>
      <div style={S.card}>
        <h3 style={S.secTitle}>👥 കളിക്കാർ</h3>
        <div style={S.chipWrap}>
          {assignments.map(a => (
            <div key={a.name} style={{ ...S.playerPill, background: a.isImposter ? "#e63946" : "#2a9d8f" }}>
              {a.name}
            </div>
          ))}
        </div>
        <p style={S.muted}>ആർ imposter ആണ്? Clue-കൾ കേൾക്കൂ!</p>
      </div>
      <div style={S.card}>
        <h3 style={S.secTitle}>🕵️ Imposter ഊഹം</h3>
        <p style={S.muted}>Discussion കഴിഞ്ഞ് imposter reveal ആയോ? Word guess ചെയ്യട്ടെ!</p>
        <input style={{ ...S.input, width: "100%", boxSizing: "border-box", marginTop: 10 }}
          value={guessedWord} onChange={e => setGuessedWord(e.target.value)}
          placeholder="Word ഊഹിക്കൂ..." />
        <button onClick={checkGuess} disabled={!guessedWord.trim()}
          style={{ ...S.primary, marginTop: 12, opacity: guessedWord.trim() ? 1 : 0.4 }}>
          Result കാണൂ 🎯
        </button>
      </div>
    </div>
  );
}

function RevealScreen({ assignments, gameWord, roundResult, guessedWord, playAgain }) {
  const win = roundResult === "imposter_wins";
  return (
    <div style={S.screen}>
      <div style={{ ...S.resultBanner, background: win ? "linear-gradient(135deg,#e63946,#c1121f)" : "linear-gradient(135deg,#2a9d8f,#21867a)" }}>
        <div style={{ fontSize: 52 }}>{win ? "🕵️" : "🎉"}</div>
        <h2 style={{ fontSize: 26, fontWeight: 900, color: "#fff", margin: "8px 0 4px" }}>
          {win ? "Imposter ജയിച്ചു!" : "Players ജയിച്ചു!"}
        </h2>
        <p style={{ color: "rgba(255,255,255,0.85)", fontSize: 13, margin: 0 }}>
          {win ? `"${guessedWord}" — correct! 🎉` : `"${guessedWord}" — wrong guess!`}
        </p>
      </div>
      <div style={{ ...S.card, textAlign: "center" }}>
        <h3 style={S.secTitle}>🎯 Word ആയിരുന്നു</h3>
        <div style={{ ...S.wordBadge, fontSize: 28, padding: "14px 32px" }}>{gameWord}</div>
      </div>
      <div style={S.card}>
        <h3 style={S.secTitle}>👥 Result</h3>
        {assignments.map(a => (
          <div key={a.name} style={S.revealRow}>
            <span style={{ fontSize: 15, fontWeight: 600 }}>{a.name}</span>
            <span style={{ ...S.badge, background: a.isImposter ? "#e63946" : "#2a9d8f" }}>
              {a.isImposter ? "🕵️ Imposter" : "✅ Player"}
            </span>
          </div>
        ))}
      </div>
      <button onClick={playAgain} style={S.primary}>🔄 വീണ്ടും കളിക്കൂ</button>
    </div>
  );
}

const S = {
  root: { minHeight: "100vh", fontFamily: "'Noto Sans Malayalam', sans-serif", color: "#f0ece3", position: "relative", overflowX: "hidden" },
  bg: { position: "fixed", inset: 0, zIndex: 0, background: "linear-gradient(135deg,#0d0d1a 0%,#1a0a2e 50%,#0a1a2e 100%)" },
  grain: { position: "fixed", inset: 0, zIndex: 1, pointerEvents: "none", opacity: 0.04, backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")" },
  screen: { position: "relative", zIndex: 2, maxWidth: 420, margin: "0 auto", padding: "28px 16px 80px", display: "flex", flexDirection: "column", gap: 16 },
  logoWrap: { textAlign: "center", padding: "12px 0" },
  logo: { fontSize: 52, lineHeight: 1 },
  title: { fontSize: 32, fontWeight: 900, margin: "4px 0 0", background: "linear-gradient(90deg,#ffd166,#ff6b6b)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", letterSpacing: 2 },
  sub: { color: "#aaa8b8", margin: "4px 0 0", fontSize: 13 },
  card: { background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.10)", borderRadius: 16, padding: 20, backdropFilter: "blur(8px)" },
  secTitle: { margin: "0 0 12px", fontSize: 15, fontWeight: 700, color: "#ffd166" },
  chipWrap: { display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 12 },
  chip: { display: "flex", alignItems: "center", gap: 6, background: "rgba(255,209,102,0.12)", border: "1px solid rgba(255,209,102,0.3)", borderRadius: 24, padding: "6px 12px", fontSize: 13 },
  xBtn: { background: "none", border: "none", color: "#ff6b6b", cursor: "pointer", fontSize: 12 },
  muted: { color: "#777", fontSize: 12, margin: "6px 0 0", textAlign: "center" },
  row: { display: "flex", gap: 8 },
  input: { flex: 1, background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.15)", borderRadius: 10, padding: "10px 14px", color: "#f0ece3", fontSize: 15, outline: "none", fontFamily: "inherit" },
  plusBtn: { background: "linear-gradient(135deg,#ffd166,#ff6b6b)", border: "none", borderRadius: 10, width: 44, color: "#0d0d1a", fontWeight: 900, fontSize: 22, cursor: "pointer" },
  counter: { display: "flex", alignItems: "center", gap: 20, justifyContent: "center" },
  cBtn: { background: "rgba(255,255,255,0.1)", border: "none", borderRadius: 8, width: 40, height: 40, color: "#f0ece3", fontSize: 22, cursor: "pointer" },
  cVal: { fontSize: 32, fontWeight: 900, color: "#ffd166" },
  progBar: { height: 4, background: "rgba(255,255,255,0.1)", borderRadius: 4, overflow: "hidden", margin: "0 0 4px" },
  progFill: { height: "100%", background: "linear-gradient(90deg,#ffd166,#ff6b6b)", transition: "width 0.5s" },
  primary: { background: "linear-gradient(135deg,#ffd166,#ff6b6b)", border: "none", borderRadius: 14, padding: "16px 24px", width: "100%", color: "#0d0d1a", fontWeight: 900, fontSize: 17, cursor: "pointer", fontFamily: "inherit", boxShadow: "0 4px 24px rgba(255,107,107,0.3)" },
  revealBtn: { background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.2)", borderRadius: 12, padding: "14px 28px", color: "#f0ece3", fontSize: 16, cursor: "pointer", fontFamily: "inherit" },
  impBadge: { background: "linear-gradient(135deg,#e63946,#c1121f)", borderRadius: 12, padding: "12px 24px", fontSize: 20, fontWeight: 900, boxShadow: "0 4px 20px rgba(230,57,70,0.4)" },
  hintBox: { background: "rgba(230,57,70,0.08)", border: "1px solid rgba(230,57,70,0.3)", borderRadius: 14, padding: "14px 18px", maxWidth: 300, width: "100%", boxSizing: "border-box" },
  hintLabel: { color: "#ff6b6b", fontWeight: 700, fontSize: 13, margin: "0 0 6px", textAlign: "left" },
  hintText: { color: "#e0d9c8", fontSize: 14, lineHeight: 1.7, margin: 0, textAlign: "left", fontStyle: "italic" },
  wordBadge: { background: "linear-gradient(135deg,#ffd166,#f4a261)", color: "#0d0d1a", borderRadius: 12, padding: "12px 28px", fontSize: 24, fontWeight: 900, boxShadow: "0 4px 20px rgba(255,209,102,0.3)", display: "inline-block" },
  starterName: { background: "linear-gradient(90deg,#ffd166,#ff6b6b)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", fontSize: 36, fontWeight: 900, letterSpacing: 1, minHeight: 44 },
  starterPill: { background: "linear-gradient(135deg,#ffd166,#ff6b6b)", color: "#0d0d1a", borderRadius: 20, padding: "8px 18px", fontWeight: 800, fontSize: 15 },
  playerPill: { borderRadius: 20, padding: "6px 14px", fontSize: 13, fontWeight: 600, color: "#fff" },
  resultBanner: { borderRadius: 20, padding: "28px 20px", textAlign: "center" },
  revealRow: { display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 0", borderBottom: "1px solid rgba(255,255,255,0.06)" },
  badge: { borderRadius: 20, padding: "4px 12px", fontSize: 12, fontWeight: 700, color: "#fff" },
};
