import "dotenv/config";
import { hash } from "bcryptjs";
import { prisma } from "../src/lib/prisma";

const content = [
  // Home
  ["Home page", "homeEyebrow", "A weavers' cooperative in Kodumbu, Kerala", "text"],
  ["Home page", "homeTitle", "Every thread carries a story from Kodumbu", "text"],
  ["Home page", "homeIntro", "We are a cooperative of handloom weavers preserving the quiet discipline of the loom while creating textiles made for everyday life.", "textarea"],
  ["Home page", "homePrimaryCta", "Explore the collection", "text"],
  ["Home page", "homeSecondaryCta", "Meet the makers", "text"],
  ["Home page", "featuredTitle", "Woven for living", "text"],
  ["Home page", "featuredIntro", "Soft cotton, patient hands, and colours drawn from the world around us.", "textarea"],
  ["Home page", "craftTitle", "One loom, many hands", "text"],
  ["Home page", "craftIntro", "The cooperative keeps work steady and skills close to home.", "textarea"],
  ["Home page", "newsTitle", "News from the loom", "text"],
  ["Home page", "newsIntro", "Updates from our weavers, exhibitions, and community work.", "textarea"],
  ["Home page", "quoteText", "When a loom keeps moving, a whole household keeps its rhythm.", "textarea"],
  ["Home page", "quoteAttribution", "Senior weaver, Kodumbu", "text"],
  // About
  ["About page", "aboutEyebrow", "About the society", "text"],
  ["About page", "aboutTitle", "Woven into Kodumbu", "text"],
  ["About page", "aboutLead", "Kodumbu Weavers Cooperative Society brings independent handloom families together so their craft has a steady place in the modern world.", "textarea"],
  ["About page", "aboutStoryTitle", "How we began", "text"],
  ["About page", "aboutStory", "The society began as a small group of neighbouring families who shared looms, raw cotton, and the long hours of the weaving season. Over time, that informal circle became a cooperative: a place to source materials fairly, share training, and bring finished cloth to customers without losing the character of handmade work.", "textarea"],
  ["About page", "aboutMissionTitle", "What we stand for", "text"],
  ["About page", "aboutMission", "Regular work for every member\nFair payment for every metre woven\nSkills passed to the next generation\nHonest materials and lasting cloth", "textarea"],
  ["About page", "aboutStatsTitle", "The cooperative today", "text"],
  ["About page", "statOneValue", "35+", "text"],
  ["About page", "statOneLabel", "weaver families", "text"],
  ["About page", "statTwoValue", "12", "text"],
  ["About page", "statTwoLabel", "shared looms", "text"],
  ["About page", "statThreeValue", "4", "text"],
  ["About page", "statThreeLabel", "weaving clusters", "text"],
  // Craft
  ["Our craft", "craftPageEyebrow", "Our craft", "text"],
  ["Our craft", "craftPageTitle", "The making of a metre", "text"],
  ["Our craft", "craftPageLead", "Nothing here is rushed. Each stage asks for attention, and the cloth keeps a record of the hands that made it.", "textarea"],
  ["Our craft", "stepOneTitle", "Cotton is chosen", "text"],
  ["Our craft", "stepOneBody", "We select yarn for strength, feel, and how it takes colour. Softer counts are kept for daily wear; finer counts are reserved for ceremonial weaves.", "textarea"],
  ["Our craft", "stepTwoTitle", "The warp is set", "text"],
  ["Our craft", "stepTwoBody", "Threads are measured and wound onto the beam. This quiet preparation decides the balance and drape of the finished fabric.", "textarea"],
  ["Our craft", "stepThreeTitle", "The loom moves", "text"],
  ["Our craft", "stepThreeBody", "Pit and frame looms work in alternation: shed, pick, beat. The rhythm is steady, but small variations remain, as they should in handloom cloth.", "textarea"],
  ["Our craft", "stepFourTitle", "Cloth is finished", "text"],
  ["Our craft", "stepFourBody", "The fabric is washed, checked, and folded by the members who made it. Any imperfection is inspected before it reaches the collection.", "textarea"],
  // Site
  ["Site settings", "siteName", "Kodumbu Weavers", "text"],
  ["Site settings", "siteTagline", "Cooperative Society", "text"],
  ["Site settings", "siteFooterNote", "Handloom cloth, made in Kodumbu.", "text"],
  ["Site settings", "adminWelcome", "Content office", "text"],
] as const;

const products = [
  {
    title: "Morning Mist Cotton Saree",
    slug: "morning-mist-cotton-saree",
    category: "Sarees",
    description: "A light cotton saree with a soft blue body, narrow border, and a restrained temple motif. Woven for long wear and easy drape.",
    price: "₹2,450",
    imageUrl: "/images/collection-blue.svg",
    featured: true,
    sortOrder: 1,
  },
  {
    title: "Rose Garden Border Saree",
    slug: "rose-garden-border-saree",
    category: "Sarees",
    description: "Warm rose tones with a fine contrasting border. A gentle festive weave that still feels like an everyday favourite.",
    price: "₹2,690",
    imageUrl: "/images/collection-rose.svg",
    featured: true,
    sortOrder: 2,
  },
  {
    title: "Sage Check Cotton Dhoti",
    slug: "sage-check-cotton-dhoti",
    category: "Dhotis",
    description: "A breathable cotton dhoti with a quiet check and clean finish, woven on frame looms by the cooperative's younger members.",
    price: "₹980",
    imageUrl: "/images/collection-sage.svg",
    featured: true,
    sortOrder: 3,
  },
  {
    title: "Lilac Stripe Stole",
    slug: "lilac-stripe-stole",
    category: "Stoles",
    description: "A narrow stole in lilac with fine horizontal stripes. Light enough for travel and patient enough for daily use.",
    price: "₹750",
    imageUrl: "/images/collection-lilac.svg",
    featured: false,
    sortOrder: 4,
  },
  {
    title: "Kodumbu Loom Cushion Cover",
    slug: "kodumbu-loom-cushion-cover",
    category: "Home",
    description: "A sturdy cotton cushion cover that carries the cooperative's diamond motif in muted indigo and sage.",
    price: "₹620",
    imageUrl: "/images/hero-loom.svg",
    featured: false,
    sortOrder: 5,
  },
] as const;

const news = [
  {
    title: "New shared loom installed at the east cluster",
    slug: "new-shared-loom-east-cluster",
    summary: "A new frame loom has begun work in the east weaving cluster, giving four families more regular hours this season.",
    body: "The cooperative installed a new frame loom this month with support from member contributions. It has already been used to prepare cotton for the coming festive orders, and training for two apprentices will begin next week.",
    imageUrl: "/images/loom-detail.svg",
    publishedAt: new Date("2026-12-12T09:00:00.000Z"),
  },
  {
    title: "Kodumbu textiles at the district craft fair",
    slug: "kodumbu-textiles-district-craft-fair",
    summary: "Our members will present a small collection of cotton sarees and stoles at the district craft fair next month.",
    body: "A group of six weavers will travel with a curated selection of everyday and ceremonial cloth. The fair is also an opportunity to meet other cooperatives and compare notes on sustainable sourcing.",
    imageUrl: "/images/cooperative.svg",
    publishedAt: new Date("2026-11-28T09:00:00.000Z"),
  },
  {
    title: "Apprentices complete their first weaving course",
    slug: "apprentices-complete-first-weaving-course",
    summary: "Three young apprentices have finished their first course and now work alongside senior weavers on shared looms.",
    body: "The twelve-week course covered warp preparation, loom maintenance, and basic motif work. The cooperative plans to run the next intake after the harvest season.",
    imageUrl: "/images/weaver-hands.svg",
    publishedAt: new Date("2026-10-16T09:00:00.000Z"),
  },
] as const;

const gallery = [
  ["Loom at rest", "/images/loom-detail.svg", "A frame loom between weaving sessions", 1],
  ["Hands on the shuttle", "/images/weaver-hands.svg", "A member passing the shuttle through the shed", 2],
  ["Cooperative meeting", "/images/cooperative.svg", "Weekly planning meeting at the society", 3],
  ["Blue weave detail", "/images/collection-blue.svg", "Border detail of a cotton saree", 4],
  ["Colour studies", "/images/collection-rose.svg", "Pastel yarn samples kept beside the loom", 5],
  ["Finished folds", "/images/collection-sage.svg", "Finished cotton cloth ready for inspection", 6],
] as const;

const contacts = [
  ["address", "Address", "Kodumbu, Palakkad, Kerala, India", "https://maps.google.com/?q=Kodumbu+Palakkad+Kerala"],
  ["phone", "Phone", "+91 00000 00000", "tel:+910000000000"],
  ["email", "Email", "hello@kodumbu.example", "mailto:hello@kodumbu.example"],
  ["hours", "Visiting hours", "Monday to Saturday, 9:30 am – 5:30 pm", null],
] as const;

async function main() {
  const adminEmail = process.env.ADMIN_EMAIL ?? "admin@kodumbu.example";
  const adminPassword = process.env.ADMIN_PASSWORD ?? "Kodumbu@2026";
  const adminName = process.env.ADMIN_NAME ?? "Kodumbu Admin";
  const passwordHash = await hash(adminPassword, 12);

  await prisma.user.upsert({
    where: { email: adminEmail },
    update: { name: adminName, passwordHash },
    create: { email: adminEmail, name: adminName, passwordHash },
  });

  for (const [groupName, key, value, kind] of content) {
    await prisma.siteContent.upsert({
      where: { key },
      update: { groupName, value, label: key.replace(/([A-Z])/g, " $1"), kind },
      create: { groupName, key, value, label: key.replace(/([A-Z])/g, " $1"), kind },
    });
  }

  for (const product of products) {
    await prisma.product.upsert({
      where: { slug: product.slug },
      update: product,
      create: product,
    });
  }

  for (const post of news) {
    await prisma.newsPost.upsert({
      where: { slug: post.slug },
      update: { ...post, published: true },
      create: { ...post, published: true },
    });
  }

  await prisma.galleryImage.deleteMany();
  await prisma.galleryImage.createMany({
    data: gallery.map(([title, imageUrl, caption, sortOrder]) => ({ title, imageUrl, caption, sortOrder })),
  });

  for (const [key, label, value, href] of contacts) {
    await prisma.contactDetail.upsert({
      where: { key },
      update: { label, value, href },
      create: { key, label, value, href },
    });
  }

  console.log("Seeded Kodumbu Weavers website content");
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
