export type Testimonial = {
  name: string;
  role: string;
  company?: string;
  quote: string;
  photo?: string;
  linkedin?: string;
  github?: string;
};

/**
 * Public testimonial cards. Mobile numbers and emails from the request
 * replies stay out of this file and are not shown on the site.
 */
export const testimonials: Testimonial[] = [
  {
    name: "Nicole Gunn",
    role: "Developer",
    company: "Checkmate",
    quote:
      "It was a pleasure working with Rodrigo during his placement at Checkmate through Mission Ready HQ. Rodrigo demonstrated a proactive approach to learning, a genuine interest in understanding the business requirements behind the technical work, and a willingness to take on feedback. He worked well collaboratively and approached challenges with a positive attitude. I would happily recommend Rodrigo to a team looking for a motivated and enthusiastic developer.",
    photo: "/images/testimonials/NicoleGunn.png",
    linkedin: "https://www.linkedin.com/in/nicole-gunn-web-dev/",
    github: "https://github.com/nicolegunn",
  },
  {
    name: "Bonnie Wall",
    role: "Level 4 Trainer",
    company: "Mission Ready",
    quote:
      "Rodrigo was an enthusiastic candidate with Mission Ready. He was inquisitive, personable, always ready to discuss and try new ideas. He was an active member of his team, who encouraged others and devised methods to increase collaboration and progress projects. He showed a good ability to refactor and write clean, minimal code. He was conscious of best practices and strived to follow them, as evidenced in his descriptive commit history in GitHub. Rodrigo is dependable, positive and has a future-focused approach to coding.",
    photo: "/images/testimonials/BonnieWall.png",
    linkedin: "https://www.linkedin.com/in/bonnie-wall",
    github: "https://github.com/bonne-bonne",
  },
  {
    name: "Andrew Ford",
    role: "Level 5 Trainer",
    company: "Mission Ready",
    quote:
      "I was lucky enough to train Rodrigo for Level 5 at Mission Ready. He is a great student and open to feedback, always eager to improve his skills.",
    photo: "/images/testimonials/AndrewFord.jpg",
    linkedin: "https://www.linkedin.com/in/andrewjamesford/",
    github: "https://github.com/andrewjamesford",
  },
  {
    name: "Munish Kumar",
    role: "Intern",
    company: "Checkmate",
    quote:
      "I had a great experience working with Rodrigo during my software development internship at Checkmate. He was always approachable and willing to share his technical knowledge. His guidance, patience and support helped me understand the codebase, work through technical challenges and improve my development skills. I really appreciated his time and encouragement throughout the internship. Thank you, Rodrigo!",
    photo: "/images/testimonials/Munish-Kumar.jpg",
    linkedin: "https://github.com/munishk686",
    github: "https://github.com/munishk686",
  },
  {
    name: "Daniele Costa",
    role: "UX Designer",
    quote:
      "I worked with Rodrigo on Mission 5, a Z Energy station locator project. I was part of the UX design team, and Rodrigo was part of the development team. We handed over our high-fidelity designs so his team could build selected pages. During a week of daily meetings, we reviewed progress, answered questions about the designs and discussed how to bring the prototype into development.",
    photo: "/images/testimonials/DanieleCosta.jpg",
    linkedin: "https://www.linkedin.com/in/danieleocosta/",
    github: "https://github.com/DanieleOCosta",
  },
  {
    name: "Siobhan McKinney",
    role: "Teammate",
    company: "Mission Ready",
    quote:
      "Worked with Rodrigo across several team projects at Mission Ready and he was always someone I could rely on. He took the lead on a lot of our team organisation, kept communication going and was always willing to jump in and help when one of us was stuck. He is really strong technically, but what stood out to me most was his patience and the way he worked with the rest of the team rather than just focusing on his own part. I really enjoyed working with him and would happily work with him again.",
    photo: "/images/testimonials/Siobhan.jpg",
    linkedin: "https://www.linkedin.com/in/sio-mckinney-934700283/",
    github: "https://github.com/MasterJedi-crypto",
  },
];
