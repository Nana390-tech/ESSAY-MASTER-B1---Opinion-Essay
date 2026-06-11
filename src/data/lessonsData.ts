import { UserProgress } from "../types";

export interface ParagraphPart {
  id: string;
  paragraphType: "intro" | "reason" | "opposite" | "conclusion";
  originalOrder: number;
  text: string;
}

export const APARTMENT_ESSAY_PARTS: ParagraphPart[] = [
  // Intro + opinion (3 sentences)
  { id: "i1", paragraphType: "intro", originalOrder: 1, text: "Many people nowadays prefer to live in an apartment rather than a house." },
  { id: "i2", paragraphType: "intro", originalOrder: 2, text: "In my opinion, living in a house is better, but some people disagree." },
  { id: "i3", paragraphType: "intro", originalOrder: 3, text: "In this essay, I will look at both sides and give reasons for my opinion." },

  // Reasons for my opinion (7 sentences)
  { id: "r1", paragraphType: "reason", originalOrder: 1, text: "I have three main reasons for my opinion." },
  { id: "r2", paragraphType: "reason", originalOrder: 2, text: "My first reason is that living in a house gives you more space." },
  { id: "r3", paragraphType: "reason", originalOrder: 3, text: "For example, houses usually have three or four bedrooms." },
  { id: "r4", paragraphType: "reason", originalOrder: 4, text: "Secondly, houses often have gardens." },
  { id: "r5", paragraphType: "reason", originalOrder: 5, text: "This means that you can spend more time outdoors." },
  { id: "r6", paragraphType: "reason", originalOrder: 6, text: "My third reason is that flats are noisy." },
  { id: "r7", paragraphType: "reason", originalOrder: 7, text: "For example, you can hear children playing next door." },

  // Reasons for opposite opinion (6 sentences)
  { id: "o1", paragraphType: "opposite", originalOrder: 1, text: "However, some people think the opposite." },
  { id: "o2", paragraphType: "opposite", originalOrder: 2, text: "Firstly, they say that flats are cheaper, which is probably true." },
  { id: "o3", paragraphType: "opposite", originalOrder: 3, text: "For example, they are often in the center of town near the shops." },
  { id: "o4", paragraphType: "opposite", originalOrder: 4, text: "Secondly, they believe that flats are more convenient." },
  { id: "o5", paragraphType: "opposite", originalOrder: 5, text: "Finally, they claim that houses use a lot of electricity." },
  { id: "o6", paragraphType: "opposite", originalOrder: 6, text: "This means that they are bad for the environment." },

  // Conclusion (2 sentences)
  { id: "c1", paragraphType: "conclusion", originalOrder: 1, text: "In conclusion, I personally feel that houses are better." },
  { id: "c2", paragraphType: "conclusion", originalOrder: 2, text: "If everyone lived in a house, they would have more space to live in." },
];

export interface EssayTopic {
  id: string;
  title: string;
  prompt: string;
  modelAnswer: string;
  vocabulary: string[];
}

export const ESSAY_TOPICS: EssayTopic[] = [
  {
    id: "electric-cars",
    title: "Electric Cars vs. Petrol Cars",
    prompt: "Some people prefer electric cars, while others believe that petrol cars are better. Discuss both views and give your opinion.",
    modelAnswer: `Many people nowadays choose an electric car rather than a petrol car. In my opinion, it is best to drive an electric car, but some people disagree. In this essay, I will look at both sides and give reasons for my opinion.

I have three main reasons for my opinion. My first reason is that electric cars are greener than petrol cars. For example, they do not produce CO2. Secondly, electric cars are quieter than petrol cars. For example, a Nissan Patrol makes a lot of noise, but an electric car goes silently. My third reason is that electric cars are slower. This means that they are usually safer, because driving fast causes accidents, according to a newspaper article I read recently.

However, some people think the opposite. Firstly, they say that petrol cars are more exciting than electric cars, which could be true. Secondly, they believe that electric cars are not good for long distances. This means that they are not good for people who live a long way from their work. Finally, they claim that petrol cars are more convenient. For example, there are a lot of petrol stations, but not many places where you can charge an electric car.

In conclusion, I personally feel that driving an electric car is better. If everyone had an electric car, there would be less pollution.`,
    vocabulary: ["greener", "CO2", "silently", "safer", "accidents", "long distances", "convenient", "petrol stations", "pollution"]
  },
  {
    id: "smartphones",
    title: "Smartphones vs. Normal Phones",
    prompt: "Many people nowadays have smartphones rather than a normal phone. Discuss both views and give your opinion.",
    modelAnswer: `Many people nowadays have smartphones rather than a normal phone. In my opinion, a smartphone is better than a normal phone, but some people disagree. In this essay, I will look at both sides and give reasons for my opinion.

I have three main reasons for my opinion. My first reason is that you can contact friends on your smartphone. For example, it is easy to call friends to meet for coffee, a meal or to see a movie. Secondly, smartphones are good for social media. For example, you can connect with people on Facebook or LinkedIn from your iPhone or Android device. My third reason is that there are fun games on smartphones. This means that you can enjoy yourself when you are waiting for someone.

However, some people think the opposite. Firstly, they say that smartphones are easy to steal, which is probably true. Secondly, they believe that smartphones are expensive. For example, an iPhone 6 costs about 3000 dirhams. Finally, they claim that they stop students studying, according to a newspaper article I read recently. This means that many students fail their exams.

In conclusion, I personally feel that smartphones are better. If everyone had a smartphone, they would spend time with a lot of friends.`,
    vocabulary: ["contact", "social media", "enjoy yourself", "expensive", "fail", "steal", "iPhone", "connect", "dirhams"]
  },
  {
    id: "studying-online",
    title: "Studying Online vs. College Classrooms",
    prompt: "Studying online is the best way to get a good education. To what extent do you agree or disagree?",
    modelAnswer: `Many people nowadays prefer doing an online course rather than going to college. In my opinion, studying on a college campus is better, but some people disagree. In this essay, I will look at both sides and give reasons for my opinion.

I have three main reasons for my opinion. My first reason is that studying online is boring. For example, you can't spend time with friends. Secondly, studying an online course is more difficult than going to class. This means that students often do not finish, according to a newspaper article I read recently. My third reason is that you have to spend hours sitting at a computer. For example, you usually have to join a discussion group, which is exhausting.

However, some people think the opposite. Firstly, they say that travelling to school or college is a waste of time, which I don't agree with. Secondly, they believe that you can study with people from all over the world. This means that it is more interesting. Finally, they claim that online courses are cheaper. For example, they don't have to pay for the college buildings.

In conclusion, I personally feel that going to college is better. If everyone studied on a campus, they would learn how to cooperate more easily.`,
    vocabulary: ["online course", "boring", "exhausting", "discussion group", "waste of time", "campus", "cooperate", "cheaper", "buildings"]
  },
  {
    id: "school-best-days",
    title: "Are Schooldays the Best?",
    prompt: "'Schooldays are the best days of your life'. Discuss this statement and give your opinion.",
    modelAnswer: `Many people nowadays think that school is the best time of life rather than work. In my opinion, going to school is better, but some people disagree. In this essay, I will look at both sides and give reasons for my opinion.

I have three main reasons for my opinion. My first reason is that you do not have any responsibilities. For example, you do not have to pay rent. Secondly, you spend all day with your friends. This means that you are never bored. My third reason is that when you are at school, you learn many different things. For example, you learn how to speak English well and how to do maths easily and quickly.

However, some people think the opposite. Firstly, they say that working is better. For example, you earn money when you work. Secondly, they believe that being at school is boring, which is probably true. Finally, they claim that many children are bullied at school. This means that they don't enjoy their schooldays.

In conclusion, I personally feel that school days are better than working. If everyone enjoyed their time at school, they would be happier throughout their lives.`,
    vocabulary: ["responsibilities", "pay rent", "bored", "easily", "quickly", "earn money", "bullied", "schooldays", "happier"]
  },
  {
    id: "work-age",
    title: "Retirement Age: 60 vs. 70",
    prompt: "Some people think that people should work until they are 70, while others believe they should stop at 60. Discuss both views and give your opinion.",
    modelAnswer: `Many people nowadays prefer to stop working at 60 rather than retiring at 70. In my opinion, it is better to work until 70, but some people disagree. In this essay, I will look at both sides and give reasons for my opinion.

I have three main reasons for my opinion. My first reason is that working keeps you healthy. For example, you stay active every day. Secondly, you will earn more money. This means that you can live comfortably and travel. My third reason is that it is good for the economy. For example, experienced workers can help young people.

However, some people think the opposite. Firstly, they say that a young person can do your job, which could be true. Secondly, they believe that you can spend time doing what you like. This means that you have more free time. Finally, they claim that old people need to rest. For example, working is exhausting when you are old.

In conclusion, I personally feel that working until 70 is better. If everyone worked until they were old, the country would be richer.`,
    vocabulary: ["retiring", "comfortable", "economy", "experienced", "rest", "active", "exhausting", "richer", "reasons"]
  }
];

export interface IrregularVerb {
  verb: string;
  past: string;
  flag?: "exam" | "same" | "basic";
}

export const IRREGULAR_VERBS: IrregularVerb[] = [
  { verb: "be", past: "was/were", flag: "basic" },
  { verb: "beat", past: "beat", flag: "same" },
  { verb: "become", past: "became" },
  { verb: "begin", past: "began" },
  { verb: "bite", past: "bit", flag: "same" },
  { verb: "break", past: "broke" },
  { verb: "bring", past: "brought" },
  { verb: "build", past: "built" },
  { verb: "buy", past: "bought" },
  { verb: "catch", past: "caught" },
  { verb: "choose", past: "chose" },
  { verb: "come", past: "came" },
  { verb: "cost", past: "cost", flag: "same" },
  { verb: "cut", past: "cut", flag: "same" },
  { verb: "dig", past: "dug" },
  { verb: "do", past: "did" },
  { verb: "drink", past: "drank" },
  { verb: "drive", past: "drove" },
  { verb: "eat", past: "ate" },
  { verb: "fall", past: "fell" },
  { verb: "feel", past: "felt" },
  { verb: "fight", past: "fought" },
  { verb: "find", past: "found" },
  { verb: "forget", past: "forgot" },
  { verb: "freeze", past: "froze" },
  { verb: "get", past: "got", flag: "exam" },
  { verb: "give", past: "gave" },
  { verb: "go", past: "went", flag: "basic" },
  { verb: "grow", past: "grew" },
  { verb: "have", past: "had" },
  { verb: "hear", past: "heard" },
  { verb: "hide", past: "hid" },
  { verb: "hit", past: "hit", flag: "same" },
  { verb: "hold", past: "held" },
  { verb: "hurt", past: "hurt", flag: "same" },
  { verb: "keep", past: "kept" },
  { verb: "know", past: "knew" },
  { verb: "leave", past: "left" },
  { verb: "lend", past: "lent" },
  { verb: "let", past: "let", flag: "same" },
  { verb: "lose", past: "lost" },
  { verb: "make", past: "made", flag: "basic" },
  { verb: "meet", past: "met" },
  { verb: "pay", past: "paid" },
  { verb: "put", past: "put", flag: "same" },
  { verb: "quit", past: "quit", flag: "same" },
  { verb: "read", past: "read", flag: "same" },
  { verb: "ride", past: "rode" },
  { verb: "ring", past: "rang" },
  { verb: "say", past: "said" },
  { verb: "see", past: "saw" },
  { verb: "sell", past: "sold" },
  { verb: "send", past: "sent" },
  { verb: "shut", past: "shut", flag: "same" },
  { verb: "sing", past: "sang" },
  { verb: "sit", past: "sat" },
  { verb: "sleep", past: "slept" },
  { verb: "speak", past: "spoke" },
  { verb: "spend", past: "spent" },
  { verb: "stand", past: "stood" },
  { verb: "steal", past: "stole" },
  { verb: "stick", past: "stuck" },
  { verb: "swim", past: "swam" },
  { verb: "take", past: "took", flag: "exam" },
  { verb: "teach", past: "taught" },
  { verb: "tell", past: "told" },
  { verb: "think", past: "thought" },
  { verb: "throw", past: "threw" },
  { verb: "wear", past: "wore" },
  { verb: "understand", past: "understood" },
  { verb: "win", past: "won" },
  { verb: "write", past: "wrote" }
];

export const CONNECTING_WORDS = [
  { word: "first", example: "My first reason is that..." },
  { word: "third", example: "My third reason is that…" },
  { word: "firstly", example: "Firstly, we must consider..." },
  { word: "secondly", example: "Secondly, it is quieter..." },
  { word: "finally", example: "Finally, they claim that..." },
  { word: "for example", example: "For example, they do not produce CO2." },
  { word: "means", example: "This means that they are usually safer." },
  { word: "however", example: "However, some people think the opposite." },
  { word: "rather than", example: "Some people prefer electric cars rather than petrol cars." },
  { word: "in conclusion", example: "In conclusion, I feel they are better." },
  { word: "opinion", example: "In my opinion, studying online is boring." },
  { word: "essay", example: "In this essay, I will look at both sides." }
];

/**
 * Initial Draft State for Essay Builder
 */
export const INITIAL_DRAFT = {
  introTopic: "",
  introOpinion: "",
  introExpect: "In this essay, I will look at both sides and give reasons for my opinion.",
  body1Intro: "I have three main reasons for my opinion.",
  body1Reason1: "",
  body1Exp1: "",
  body1Reason2: "",
  body1Exp2: "",
  body1Reason3: "",
  body1Exp3: "",
  body2Intro: "However, some people think the opposite.",
  body2Reason1: "",
  body2Exp1: "",
  body2Reason2: "",
  body2Exp2: "",
  body2Reason3: "",
  body2Exp3: "",
  conclusionOpinion: "",
  conclusionConditional: ""
};
