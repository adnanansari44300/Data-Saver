/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Phrase, TranslationLanguage } from "../types";

export const TRANSLATION_LANGUAGES: TranslationLanguage[] = [
  { code: "es", name: "Spanish", nativeName: "Español", flag: "🇪🇸" },
  { code: "fr", name: "French", nativeName: "Français", flag: "🇫🇷" },
  { code: "de", name: "German", nativeName: "Deutsch", flag: "🇩🇪" },
  { code: "it", name: "Italian", nativeName: "Italiano", flag: "🇮🇹" },
  { code: "ja", name: "Japanese", nativeName: "日本語", flag: "🇯🇵" },
  { code: "zh", name: "Chinese (Mandarin)", nativeName: "中文", flag: "🇨🇳" },
  { code: "pt", name: "Portuguese", nativeName: "Português", flag: "🇵🇹" },
  { code: "ar", name: "Arabic", nativeName: "العربية", flag: "🇸🇦" }
];

export const PHRASES_BY_LANGUAGE: Record<string, Phrase[]> = {
  es: [
    // Greetings
    { id: "es-1", english: "Hello", translation: "Hola", phonetic: "OH-lah", category: "greetings" },
    { id: "es-2", english: "Good morning", translation: "Buenos días", phonetic: "BWEH-nos DEE-ahs", category: "greetings" },
    { id: "es-3", english: "Thank you", translation: "Gracias", phonetic: "GRAH-syahs", category: "greetings" },
    { id: "es-4", english: "Please", translation: "Por favor", phonetic: "por fah-VOR", category: "greetings" },
    { id: "es-5", english: "Yes / No", translation: "Sí / No", phonetic: "see / noh", category: "greetings" },
    { id: "es-6", english: "Do you speak English?", translation: "¿Habla inglés?", phonetic: "AH-blah een-GLEHS?", category: "greetings" },
    { id: "es-7", english: "Goodbye", translation: "Adiós", phonetic: "ah-DEE-ohs", category: "greetings" },
    
    // Dining
    { id: "es-8", english: "Water, please", translation: "Agua, por favor", phonetic: "AH-gwah por fah-VOR", category: "dining" },
    { id: "es-9", english: "The bill, please", translation: "La cuenta, por favor", phonetic: "lah KWEHN-tah por fah-VOR", category: "dining" },
    { id: "es-10", english: "Delicious", translation: "Delicioso", phonetic: "deh-lee-SYOH-so", category: "dining" },
    { id: "es-11", english: "A table for two", translation: "Una mesa para dos", phonetic: "OO-nah MEH-sah PAH-rah dohs", category: "dining" },
    { id: "es-12", english: "Vegetarian", translation: "Vegetariano", phonetic: "beh-heh-tah-RYAH-noh", category: "dining" },
    
    // Navigation
    { id: "es-13", english: "Where is the bathroom?", translation: "¿Dónde está el baño?", phonetic: "DOHN-deh ehs-TAH ehl BAH-nyoh?", category: "navigation" },
    { id: "es-14", english: "Where is the train station?", translation: "¿Dónde está la estación de tren?", phonetic: "DOHN-deh ehs-TAH lah ehs-tah-SYOHN de trehn?", category: "navigation" },
    { id: "es-15", english: "Where is the hotel?", translation: "¿Dónde está el hotel?", phonetic: "DOHN-deh ehs-TAH ehl oh-TEHL?", category: "navigation" },
    { id: "es-16", english: "Left / Right / Straight", translation: "Izquierda / Derecha / Derecho", phonetic: "eeth-KYEHR-dah / deh-REH-chah / deh-REH-choh", category: "navigation" },
    { id: "es-17", english: "Map", translation: "Mapa", phonetic: "MAH-pah", category: "navigation" },
    
    // Emergency
    { id: "es-18", english: "Help me!", translation: "¡Ayúdeme!", phonetic: "ah-YOO-deh-meh!", category: "emergency" },
    { id: "es-19", english: "I need a doctor", translation: "Necesito un médico", phonetic: "neh-theh-SEE-toh oon MEH-dee-koh", category: "emergency" },
    { id: "es-20", english: "Where is the hospital?", translation: "¿Dónde está el hospital?", phonetic: "DOHN-deh ehs-TAH ehl ohs-pee-TAHL?", category: "emergency" },
    { id: "es-21", english: "Call the police", translation: "Llame a la policía", phonetic: "YAH-meh ah lah poh-lee-SEE-ah", category: "emergency" },
    { id: "es-22", english: "I am lost", translation: "Estoy perdido / perdida", phonetic: "ehs-TOY pehr-DEE-doh / pehr-DEE-dah", category: "emergency" },
    
    // Shopping
    { id: "es-23", english: "How much is this?", translation: "¿Cuánto cuesta esto?", phonetic: "KWAHN-toh KWEHS-tah EHS-toh?", category: "shopping" },
    { id: "es-24", english: "Do you accept cards?", translation: "¿Aceptan tarjetas?", phonetic: "ah-THEHP-tahn tahr-HEH-tahs?", category: "shopping" },
    { id: "es-25", english: "Too expensive", translation: "Muy caro", phonetic: "mwee KAH-roh", category: "shopping" }
  ],
  fr: [
    // Greetings
    { id: "fr-1", english: "Hello / Good day", translation: "Bonjour", phonetic: "bohn-ZHOOR", category: "greetings" },
    { id: "fr-2", english: "Good evening", translation: "Bonsoir", phonetic: "bohn-SWAHR", category: "greetings" },
    { id: "fr-3", english: "Thank you", translation: "Merci", phonetic: "mair-SEE", category: "greetings" },
    { id: "fr-4", english: "Please", translation: "S'il vous plaît", phonetic: "seel voo pleh", category: "greetings" },
    { id: "fr-5", english: "Yes / No", translation: "Oui / Non", phonetic: "wee / nohn", category: "greetings" },
    { id: "fr-6", english: "Do you speak English?", translation: "Parlez-vous anglais?", phonetic: "par-LAY voo ahn-GLEH?", category: "greetings" },
    { id: "fr-7", english: "Goodbye", translation: "Au revoir", phonetic: "oh ruh-VWAR", category: "greetings" },
    
    // Dining
    { id: "fr-8", english: "Water, please", translation: "De l'eau, s'il vous plaît", phonetic: "duh loh, seel voo pleh", category: "dining" },
    { id: "fr-9", english: "The bill, please", translation: "L'addition, s'il vous plaît", phonetic: "lah-dee-SYOHN, seel voo pleh", category: "dining" },
    { id: "fr-10", english: "Delicious", translation: "Délicieux", phonetic: "day-lee-SYUH", category: "dining" },
    { id: "fr-11", english: "A table for two", translation: "Une table pour deux", phonetic: "ewn tah-bluh poor duh", category: "dining" },
    { id: "fr-12", english: "Vegetarian", translation: "Végétarien", phonetic: "vay-zhay-tah-RYAHN", category: "dining" },
    
    // Navigation
    { id: "fr-13", english: "Where is the bathroom?", translation: "Où sont les toilettes?", phonetic: "oo sohn lay twah-LEHT?", category: "navigation" },
    { id: "fr-14", english: "Where is the train station?", translation: "Où est la gare?", phonetic: "oo eh lah gahr?", category: "navigation" },
    { id: "fr-15", english: "Where is the hotel?", translation: "Où est l'hôtel?", phonetic: "oo eh loh-TEHL?", category: "navigation" },
    { id: "fr-16", english: "Left / Right / Straight", translation: "Gauche / Droite / Tout droit", phonetic: "gohsh / drwat / too drwah", category: "navigation" },
    { id: "fr-17", english: "Map", translation: "Carte", phonetic: "kahrt", category: "navigation" },
    
    // Emergency
    { id: "fr-18", english: "Help me!", translation: "Aidez-moi!", phonetic: "ay-DAY mwah!", category: "emergency" },
    { id: "fr-19", english: "I need a doctor", translation: "J'ai besoin d'un médecin", phonetic: "zhay buh-ZWAHN deun mayd-SAN", category: "emergency" },
    { id: "fr-20", english: "Where is the hospital?", translation: "Où est l'hôpital?", phonetic: "oo eh loh-pee-TAHL?", category: "emergency" },
    { id: "fr-21", english: "Call the police", translation: "Appelez la police", phonetic: "ah-play lah poh-LEES", category: "emergency" },
    { id: "fr-22", english: "I am lost", translation: "Je suis perdu", phonetic: "zhuh swee pair-DEW", category: "emergency" },
    
    // Shopping
    { id: "fr-23", english: "How much is this?", translation: "C'est combien?", phonetic: "say cohn-BYAHN?", category: "shopping" },
    { id: "fr-24", english: "Do you accept cards?", translation: "Acceptez-vous las cartes?", phonetic: "ak-sep-tay voo lay kahrt?", category: "shopping" },
    { id: "fr-25", english: "Too expensive", translation: "Trop cher", phonetic: "troh shair", category: "shopping" }
  ],
  de: [
    // Greetings
    { id: "de-1", english: "Hello", translation: "Hallo", phonetic: "HAH-loh", category: "greetings" },
    { id: "de-2", english: "Good morning", translation: "Guten Morgen", phonetic: "GOO-ten MOR-gen", category: "greetings" },
    { id: "de-3", english: "Thank you", translation: "Danke", phonetic: "DAHN-kuh", category: "greetings" },
    { id: "de-4", english: "Please", translation: "Bitte", phonetic: "BIT-uh", category: "greetings" },
    { id: "de-5", english: "Yes / No", translation: "Ja / Nein", phonetic: "yah / nine", category: "greetings" },
    { id: "de-6", english: "Do you speak English?", translation: "Sprechen Sie Englisch?", phonetic: "SHPREH-khen zee ENG-lish?", category: "greetings" },
    { id: "de-7", english: "Goodbye", translation: "Auf Wiedersehen", phonetic: "owf VEE-der-zane", category: "greetings" },
    
    // Dining
    { id: "de-8", english: "Water, please", translation: "Wasser, bitte", phonetic: "VAHS-ser, BIT-uh", category: "dining" },
    { id: "de-9", english: "The bill, please", translation: "Die Rechnung, bitte", phonetic: "dee REKH-noong, BIT-uh", category: "dining" },
    { id: "de-10", english: "Delicious", translation: "Lecker", phonetic: "LECK-er", category: "dining" },
    { id: "de-11", english: "A table for two", translation: "Ein Tisch für zwei", phonetic: "ine tish feer tsvye", category: "dining" },
    { id: "de-12", english: "Vegetarian", translation: "Vegetarisch", phonetic: "veg-e-TAH-rish", category: "dining" },
    
    // Navigation
    { id: "de-13", english: "Where is the bathroom?", translation: "Wo ist die Toilette?", phonetic: "voh ist dee toy-LET-uh?", category: "navigation" },
    { id: "de-14", english: "Where is the train station?", translation: "Wo ist der Bahnhof?", phonetic: "voh ist dare BAHN-hohf?", category: "navigation" },
    { id: "de-15", english: "Where is the hotel?", translation: "Wo ist das Hotel?", phonetic: "voh ist dahs hoh-TEL?", category: "navigation" },
    { id: "de-16", english: "Left / Right / Straight", translation: "Links / Rechts / Geradeaus", phonetic: "links / rekhts / geh-RAH-deh-ows", category: "navigation" },
    { id: "de-17", english: "Map", translation: "Karte", phonetic: "KAR-tuh", category: "navigation" },
    
    // Emergency
    { id: "de-18", english: "Help me!", translation: "Helfen Sie mir!", phonetic: "HEL-fen zee meer!", category: "emergency" },
    { id: "de-19", english: "I need a doctor", translation: "Ich brauche einen Arzt", phonetic: "ikh BROW-khuh EYE-nen artst", category: "emergency" },
    { id: "de-20", english: "Where is the hospital?", translation: "Wo ist das Krankenhaus?", phonetic: "voh ist dahs KRAHN-ken-hows?", category: "emergency" },
    { id: "de-21", english: "Call the police", translation: "Rufen Sie die Polizei", phonetic: "ROO-fen zee dee poh-lee-TSYE", category: "emergency" },
    { id: "de-22", english: "I am lost", translation: "Ich habe mich verlaufen", phonetic: "ikh HAH-buh mikh fer-LOW-fen", category: "emergency" },
    
    // Shopping
    { id: "de-23", english: "How much is this?", translation: "Wie viel kostet das?", phonetic: "vee feel KOS-tet dahs?", category: "shopping" },
    { id: "de-24", english: "Do you accept cards?", translation: "Nehmen Sie Kartenzahlung?", phonetic: "NAY-men zee KAR-ten-tsah-loong?", category: "shopping" },
    { id: "de-25", english: "Too expensive", translation: "Zu teuer", phonetic: "tsoo TOY-er", category: "shopping" }
  ],
  it: [
    // Greetings
    { id: "it-1", english: "Hello / Goodbye", translation: "Ciao", phonetic: "chow", category: "greetings" },
    { id: "it-2", english: "Good morning", translation: "Buongiorno", phonetic: "bwohn-ZHOR-noh", category: "greetings" },
    { id: "it-3", english: "Thank you", translation: "Grazie", phonetic: "GRAHT-tsyeh", category: "greetings" },
    { id: "it-4", english: "Please", translation: "Per favore", phonetic: "pehr fah-VOH-reh", category: "greetings" },
    { id: "it-5", english: "Yes / No", translation: "Sì / No", phonetic: "see / noh", category: "greetings" },
    { id: "it-6", english: "Do you speak English?", translation: "Parla inglese?", phonetic: "PAR-lah een-GLEH-zeh?", category: "greetings" },
    { id: "it-7", english: "Goodbye (formal)", translation: "Arrivederci", phonetic: "ah-ree-veh-DAIR-chee", category: "greetings" },
    
    // Dining
    { id: "it-8", english: "Water, please", translation: "Acqua, per favore", phonetic: "AHK-wah pehr fah-VOH-reh", category: "dining" },
    { id: "it-9", english: "The bill, please", translation: "Il conto, per favore", phonetic: "eel KOHN-toh pehr fah-VOH-reh", category: "dining" },
    { id: "it-10", english: "Delicious", translation: "Delizioso", phonetic: "deh-leet-TSYOH-so", category: "dining" },
    { id: "it-11", english: "A table for two", translation: "Un tavolo per due", phonetic: "oon TAH-voh-loh pehr DOO-eh", category: "dining" },
    { id: "it-12", english: "Vegetarian", translation: "Vegetariano", phonetic: "veh-jeh-tah-RYAH-noh", category: "dining" },
    
    // Navigation
    { id: "it-13", english: "Where is the bathroom?", translation: "Dov'è il bagno?", phonetic: "doh-VEH eel BAHN-yoh?", category: "navigation" },
    { id: "it-14", english: "Where is the train station?", translation: "Dov'è la stazione ferroviaria?", phonetic: "doh-VEH lah staht-SYOH-neh fehr-roh-VYAH-ryah?", category: "navigation" },
    { id: "it-15", english: "Where is the hotel?", translation: "Dov'è l'hotel?", phonetic: "doh-VEH loh-TEL?", category: "navigation" },
    { id: "it-16", english: "Left / Right / Straight", translation: "Sinistra / Destra / Dritto", phonetic: "see-NEES-trah / DEHS-trah / DREET-toh", category: "navigation" },
    { id: "it-17", english: "Map", translation: "Mappa", phonetic: "MAHP-pah", category: "navigation" },
    
    // Emergency
    { id: "it-18", english: "Help me!", translation: "Aiutatemi!", phonetic: "eye-oo-TAH-teh-mee!", category: "emergency" },
    { id: "it-19", english: "I need a doctor", translation: "Ho bisogno di un medico", phonetic: "oh bee-ZOHN-yoh dee oon MEH-dee-koh", category: "emergency" },
    { id: "it-20", english: "Where is the hospital?", translation: "Dov'è l'ospedale?", phonetic: "doh-VEH lohs-peh-DAH-leh?", category: "emergency" },
    { id: "it-21", english: "Call the police", translation: "Chiamate la polizia", phonetic: "kyah-MAH-teh lah poh-leet-SEE-ah", category: "emergency" },
    { id: "it-22", english: "I am lost", translation: "Mi sono perso / persa", phonetic: "mee SOH-noh PEHR-so / PEHR-sah", category: "emergency" },
    
    // Shopping
    { id: "it-23", english: "How much is this?", translation: "Quanto costa?", phonetic: "KWAHN-toh KOHS-tah?", category: "shopping" },
    { id: "it-24", english: "Do you accept cards?", translation: "Accettate carte?", phonetic: "aht-chet-TAH-teh KAR-teh?", category: "shopping" },
    { id: "it-25", english: "Too expensive", translation: "Troppo caro", phonetic: "TROP-poh KAH-roh", category: "shopping" }
  ],
  ja: [
    // Greetings
    { id: "ja-1", english: "Hello", translation: "こんにちは", phonetic: "kon-nee-chee-wah", category: "greetings" },
    { id: "ja-2", english: "Good morning", translation: "おはようございます", phonetic: "oh-hah-yoh go-zye-mas", category: "greetings" },
    { id: "ja-3", english: "Thank you", translation: "ありがとうございます", phonetic: "ah-ree-gah-toh go-zye-mas", category: "greetings" },
    { id: "ja-4", english: "Please (requesting)", translation: "お願いします", phonetic: "o-neh-gye shee-mas", category: "greetings" },
    { id: "ja-5", english: "Yes / No", translation: "はい / いいえ", phonetic: "hye / ee-eh", category: "greetings" },
    { id: "ja-6", english: "Do you speak English?", translation: "英語が話せますか？", phonetic: "ay-go gah hah-nas-eh-mas-kah?", category: "greetings" },
    { id: "ja-7", english: "Goodbye", translation: "さようなら", phonetic: "sah-yoh-nah-rah", category: "greetings" },
    
    // Dining
    { id: "ja-8", english: "Water, please", translation: "お水を下さい", phonetic: "o-mee-zoo o koo-dah-sye", category: "dining" },
    { id: "ja-9", english: "The bill, please", translation: "お会計をお願いします", phonetic: "o-kye-kay o o-neh-gye shee-mas", category: "dining" },
    { id: "ja-10", english: "Delicious", translation: "美味しい", phonetic: "oy-shee", category: "dining" },
    { id: "ja-11", english: "A table for two", translation: "二人です", phonetic: "foo-tah-ree dehs", category: "dining" },
    { id: "ja-12", english: "Vegetarian", translation: "ベジタリアンです", phonetic: "beh-jee-tah-ree-an dehs", category: "dining" },
    
    // Navigation
    { id: "ja-13", english: "Where is the bathroom?", translation: "お手洗いはどこですか？", phonetic: "o-teh-hye-wee-vah do-ko dehs-kah?", category: "navigation" },
    { id: "ja-14", english: "Where is the train station?", translation: "駅はどこですか？", phonetic: "eh-kee vah do-ko dehs-kah?", category: "navigation" },
    { id: "ja-15", english: "Where is the hotel?", translation: "ホテルはどこですか？", phonetic: "ho-teh-roo vah do-ko dehs-kah?", category: "navigation" },
    { id: "ja-16", english: "Left / Right", translation: "左 / 右", phonetic: "hee-dah-ree / mee-gee", category: "navigation" },
    { id: "ja-17", english: "Map", translation: "地図", phonetic: "chee-zoo", category: "navigation" },
    
    // Emergency
    { id: "ja-18", english: "Help me!", translation: "助けてください！", phonetic: "tas-keh-teh koo-dah-sye!", category: "emergency" },
    { id: "ja-19", english: "I need a doctor", translation: "医者が必要です", phonetic: "ee-shah gah hee-tsu-yoh dehs", category: "emergency" },
    { id: "ja-20", english: "Where is the hospital?", translation: "病院はどこですか？", phonetic: "byoh-een vah do-ko dehs-kah?", category: "emergency" },
    { id: "ja-21", english: "Call the police", translation: "警察を呼んでください", phonetic: "kay-sats-oo yo-ndeh koo-dah-sye", category: "emergency" },
    { id: "ja-22", english: "I am lost", translation: "道に迷いました", phonetic: "mee-chee nee mah-yoy-mash-tah", category: "emergency" },
    
    // Shopping
    { id: "ja-23", english: "How much is this?", translation: "これはいくらですか？", phonetic: "ko-reh vah ee-koo-rah dehs-kah?", category: "shopping" },
    { id: "ja-24", english: "Do you accept cards?", translation: "カードは使えますか？", phonetic: "kah-do vah tsoo-kye-mas-kah?", category: "shopping" },
    { id: "ja-25", english: "Too expensive", translation: "高すぎます", phonetic: "tah-kah-soo-gee-mas", category: "shopping" }
  ],
  zh: [
    // Greetings
    { id: "zh-1", english: "Hello", translation: "你好", phonetic: "nee how", category: "greetings" },
    { id: "zh-2", english: "Good morning", translation: "早上好", phonetic: "tsow-shang how", category: "greetings" },
    { id: "zh-3", english: "Thank you", translation: "谢谢", phonetic: "shyeh-shyeh", category: "greetings" },
    { id: "zh-4", english: "Please", translation: "请", phonetic: "cheeng", category: "greetings" },
    { id: "zh-5", english: "Yes / No", translation: "是 / 不是", phonetic: "shih / boo-shih", category: "greetings" },
    { id: "zh-6", english: "Do you speak English?", translation: "你会说英语吗？", phonetic: "nee hway shwoor yeeng-yew mah?", category: "greetings" },
    { id: "zh-7", english: "Goodbye", translation: "再见", phonetic: "tsye-tsyehn", category: "greetings" },
    
    // Dining
    { id: "zh-8", english: "Water, please", translation: "请给我水", phonetic: "cheeng gay wo shway", category: "dining" },
    { id: "zh-9", english: "The bill, please", translation: "买单", phonetic: "my dahn", category: "dining" },
    { id: "zh-10", english: "Delicious", translation: "好吃", phonetic: "how-chih", category: "dining" },
    { id: "zh-11", english: "A table for two", translation: "两位", phonetic: "lyang way", category: "dining" },
    { id: "zh-12", english: "Vegetarian", translation: "素食者", phonetic: "soo-shih-juh", category: "dining" },
    
    // Navigation
    { id: "zh-13", english: "Where is the bathroom?", translation: "洗手间在哪里？", phonetic: "shee-show-jyehn tsye nah-lee?", category: "navigation" },
    { id: "zh-14", english: "Where is the train station?", translation: "火车站在哪里？", phonetic: "hwor-chuh-jahn tsye nah-lee?", category: "navigation" },
    { id: "zh-15", english: "Where is the hotel?", translation: "酒店在哪里？", phonetic: "jyow-dyehn tsye nah-lee?", category: "navigation" },
    { id: "zh-16", english: "Left / Right / Straight", translation: "左 / 右 / 一直走", phonetic: "tswor / yo / ee-jhih-zow", category: "navigation" },
    { id: "zh-17", english: "Map", translation: "地图", phonetic: "dee-too", category: "navigation" },
    
    // Emergency
    { id: "zh-18", english: "Help me!", translation: "救命！", phonetic: "jyow-meeng!", category: "emergency" },
    { id: "zh-19", english: "I need a doctor", translation: "我需要医生", phonetic: "wo shee-yow ee-shung", category: "emergency" },
    { id: "zh-20", english: "Where is the hospital?", translation: "医院在哪里？", phonetic: "ee-yee-uahn tsye nah-lee?", category: "emergency" },
    { id: "zh-21", english: "Call the police", translation: "报警", phonetic: "bow-jeeng", category: "emergency" },
    { id: "zh-22", english: "I am lost", translation: "我迷路了", phonetic: "wo mee loo luh", category: "emergency" },
    
    // Shopping
    { id: "zh-23", english: "How much is this?", translation: "这个多少钱？", phonetic: "juh-guh dwor-show chyehn?", category: "shopping" },
    { id: "zh-24", english: "Do you accept cards?", translation: "可以刷卡吗？", phonetic: "kuh-yee shwah-kah mah?", category: "shopping" },
    { id: "zh-25", english: "Too expensive", translation: "太贵了", phonetic: "tye gway luh", category: "shopping" }
  ],
  pt: [
    // Greetings
    { id: "pt-1", english: "Hello", translation: "Olá", phonetic: "oh-LAH", category: "greetings" },
    { id: "pt-2", english: "Good morning", translation: "Bom dia", phonetic: "bohn DEE-ah", category: "greetings" },
    { id: "pt-3", english: "Thank you", translation: "Obrigado (m) / Obrigada (f)", phonetic: "oh-bree-GAH-doo / oh-bree-GAH-dah", category: "greetings" },
    { id: "pt-4", english: "Please", translation: "Por favor", phonetic: "poor fah-VOR", category: "greetings" },
    { id: "pt-5", english: "Yes / No", translation: "Sim / Não", phonetic: "seeng / now", category: "greetings" },
    { id: "pt-6", english: "Do you speak English?", translation: "Fala inglês?", phonetic: "FAH-lah een-GLEHS?", category: "greetings" },
    { id: "pt-7", english: "Goodbye", translation: "Adeus / Tchau", phonetic: "ah-DEH-oos / chow", category: "greetings" },
    
    // Dining
    { id: "pt-8", english: "Water, please", translation: "Água, por favor", phonetic: "AH-gwah poor fah-VOR", category: "dining" },
    { id: "pt-9", english: "The bill, please", translation: "A conta, por favor", phonetic: "ah KOHN-tah poor fah-VOR", category: "dining" },
    { id: "pt-10", english: "Delicious", translation: "Delicioso", phonetic: "deh-lee-SYOH-soo", category: "dining" },
    { id: "pt-11", english: "A table for two", translation: "Uma mesa para dois", phonetic: "OO-mah MEH-sah PAH-rah doys", category: "dining" },
    { id: "pt-12", english: "Vegetarian", translation: "Vegetariano", phonetic: "veh-jeh-tah-RYAH-no", category: "dining" },
    
    // Navigation
    { id: "pt-13", english: "Where is the bathroom?", translation: "Onde é o banheiro?", phonetic: "OHN-deh eh oo bahn-YAY-roo?", category: "navigation" },
    { id: "pt-14", english: "Where is the train station?", translation: "Onde é a estação de trem?", phonetic: "OHN-deh eh ah ehs-tah-SOW de treng?", category: "navigation" },
    { id: "pt-15", english: "Where is the hotel?", translation: "Onde é o hotel?", phonetic: "OHN-deh eh oo oh-TEL?", category: "navigation" },
    { id: "pt-16", english: "Left / Right / Straight", translation: "Esquerda / Direita / Em frente", phonetic: "ehs-KEHR-dah / dee-RAY-tah / eng FREHN-thee", category: "navigation" },
    { id: "pt-17", english: "Map", translation: "Mapa", phonetic: "MAH-pah", category: "navigation" },
    
    // Emergency
    { id: "pt-18", english: "Help me!", translation: "Ajude-me!", phonetic: "ah-ZHOO-dee mee!", category: "emergency" },
    { id: "pt-19", english: "I need a doctor", translation: "Preciso de um médico", phonetic: "pree-SEE-zoo jee oong MEH-jee-koo", category: "emergency" },
    { id: "pt-20", english: "Where is the hospital?", translation: "Onde é o hospital?", phonetic: "OHN-deh eh oo ohs-pee-TAHL?", category: "emergency" },
    { id: "pt-21", english: "Call the police", translation: "Chame a polícia", phonetic: "SHAH-mee ah poh-LEE-syah", category: "emergency" },
    { id: "pt-22", english: "I am lost", translation: "Estou perdido", phonetic: "ehs-TOY pehr-DEE-doo", category: "emergency" },
    
    // Shopping
    { id: "pt-23", english: "How much is this?", translation: "Quanto custa?", phonetic: "KWAHN-too KOOS-tah?", category: "shopping" },
    { id: "pt-24", english: "Do you accept cards?", translation: "Aceita cartão?", phonetic: "ah-SAY-tah kahr-TOW?", category: "shopping" },
    { id: "pt-25", english: "Too expensive", translation: "Muito caro", phonetic: "MWEE-too KAH-roo", category: "shopping" }
  ],
  ar: [
    // Greetings
    { id: "ar-1", english: "Hello", translation: "مرحباً / السلام عليكم", phonetic: "mar-ha-ban / as-sa-laamu alaykum", category: "greetings" },
    { id: "ar-2", english: "Good morning", translation: "صباح الخير", phonetic: "sa-baah-ul khayr", category: "greetings" },
    { id: "ar-3", english: "Thank you", translation: "شكراً", phonetic: "shuk-ran", category: "greetings" },
    { id: "ar-4", english: "Please", translation: "من فضلك", phonetic: "min fad-lik", category: "greetings" },
    { id: "ar-5", english: "Yes / No", translation: "نعم / لا", phonetic: "na'am / laa", category: "greetings" },
    { id: "ar-6", english: "Do you speak English?", translation: "هل تتحدث الإنجليزية؟", phonetic: "hal ta-ta-had-dath ul-ing-lee-zee-yah?", category: "greetings" },
    { id: "ar-7", english: "Goodbye", translation: "مع السلامة", phonetic: "ma'as sa-laa-mah", category: "greetings" },
    
    // Dining
    { id: "ar-8", english: "Water, please", translation: "ماء من فضلك", phonetic: "maa' min fad-lik", category: "dining" },
    { id: "ar-9", english: "The bill, please", translation: "الحساب من فضلك", phonetic: "al-hee-saab min fad-lik", category: "dining" },
    { id: "ar-10", english: "Delicious", translation: "لذيذ", phonetic: "la-theeth", category: "dining" },
    { id: "ar-11", english: "A table for two", translation: "طاولة لشخصين", phonetic: "taa-wi-lah lee-shakh-sayn", category: "dining" },
    { id: "ar-12", english: "Vegetarian", translation: "نباتي", phonetic: "na-baa-tee", category: "dining" },
    
    // Navigation
    { id: "ar-13", english: "Where is the bathroom?", translation: "أين الحمام؟", phonetic: "ay-nal ham-maam?", category: "navigation" },
    { id: "ar-14", english: "Where is the train station?", translation: "أين محطة القطار؟", phonetic: "ay-na ma-hat-tat ul-qi-taar?", category: "navigation" },
    { id: "ar-15", english: "Where is the hotel?", translation: "أين الفندق؟", phonetic: "ay-nal fun-duq?", category: "navigation" },
    { id: "ar-16", english: "Left / Right / Straight", translation: "يسار / يمين / على طول", phonetic: "ya-saar / ya-meen / 'ala toul", category: "navigation" },
    { id: "ar-17", english: "Map", translation: "خريطة", phonetic: "kha-ree-tah", category: "navigation" },
    
    // Emergency
    { id: "ar-18", english: "Help me!", translation: "ساعدني!", phonetic: "saa-'id-nee!", category: "emergency" },
    { id: "ar-19", english: "I need a doctor", translation: "أحتاج إلى طبيب", phonetic: "ah-taaj ee-laa ta-beeb", category: "emergency" },
    { id: "ar-20", english: "Where is the hospital?", translation: "أين المستشفى؟", phonetic: "ay-nal mus-tash-faa?", category: "emergency" },
    { id: "ar-21", english: "Call the police", translation: "اتصل بالشرطة", phonetic: "it-ta-sil bish-shur-tah", category: "emergency" },
    { id: "ar-22", english: "I am lost", translation: "أنا تائه", phonetic: "ana taa'ih", category: "emergency" },
    
    // Shopping
    { id: "ar-23", english: "How much is this?", translation: "بكم هذا؟", phonetic: "bi-kam haa-thaa?", category: "shopping" },
    { id: "ar-24", english: "Do you accept cards?", translation: "هل تقبل البطاقة؟", phonetic: "hal taq-bal ul-bee-taa-qah?", category: "shopping" },
    { id: "ar-25", english: "Too expensive", translation: "غالٍ جداً", phonetic: "ghaa-lin jid-dan", category: "shopping" }
  ]
};
