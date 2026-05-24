export const apologyContent = {
  recipient: "cutu",
  sender: "me",
  intro: {
    eyebrow: "Good morning",
    title: "I did not want your morning to start with missing me.",
    body: "I made this while you were sleeping because you'll probably wake up while im still asleep (yk since ur my responsible bacchu) because you mean so much to me, this is not to ask for forgiveness, but to tell you ki i understand why it hurt.",
  },
  stops: [
    {
      title: "The cozy date",
      label: "Where I should have stayed present",
      body: "We were at your place, just being us, waiting for tims and having one of those quiet cozy nights that I really do love.",
      softPrompt: "This stop is to tell u ki i lovr being w u and i acc wanted to spend more time and never planned on leaving aatlu jaldi.",
    },
    {
      title: "The call",
      label: "I just shouldnt have picked it up but alas",
      body: "When my mom called and said my friend was downstairs, I treated it like a quick interruption. The plan was that I would go meet him and come back to you.",
      softPrompt: "This stop is to say ki i was dreading leaving but i liked ur idea of just 5-10 min ma hi bye kari ne paacho aai jaje.",
    },
    {
      title: "The detour",
      label: "Where I wish mara ma akkal hoti thodi si bhi",
      body: "Then he came with a product pitch and I got pulled into it. I texted you to explain, but i should've instead of texting atleast shown my dumbass to u and tell u in person.",
      softPrompt: "i swear dhingu mane khabar hot ki its smth like this or that e aave che toh hu ene pehla j naa padi det :(",
    },
    {
      title: "What I missed",
      label: "The feeling I should have protected",
      body: "Tu maro wait karti hati and taru khava nu bhi thandu thai gyu while i was chatting, and agar if i didnt showup to tell u atleast i shouldve called u right away ki bacchu khava nu khai le em.",
      // softPrompt: "I am not trying to explain this away. I am trying to understand it properly.",
    },
    {
      title: "Now in all seriousness",
      label: "The part I own",
      body: "I should have come back and asked you what you needed before deciding the rest of the night around his fuckass. I should have made you feel chosen, not like an update in between other things.",
      softPrompt: "Next time, I ask before I reroute us. (ill try not to ever btw)",
    },
    {
      title: "What I want to repair",
      label: "I know i tend to get deffensive but",
      body: "I am sorry for hurting you. I want to repair it. and mane maaf thava ni bhi koi j utaval nathi i just wanted to tell u ki ill always protect our time like it matters cause it really does to me :(",
      // softPrompt: "You do not have to meet me halfway immediately. I just want to show up better.",
    },
  ],
  final: {
    title: "No rush. I am here. Forever.",
    body: "I know a cute page does not erase the feeling. I made it because to say that u are everything to me and i cant imagine ever being without u and im not gonna let myself lose u to my fuckassery.",
    requiredLine:
      "I made this because I don’t want to rush you. I just want you to know I care.",
  },
  actions: {
    text: "Text me when you are ready",
    space: "I need a little space",
  },
};

export type ApologyStop = (typeof apologyContent.stops)[number];
