// @brahm-sitekit v1: this page is generated from the content block below.
// Edit the words in place, or ask the Studio to change them. Layout and styling live in src/components/Sections.jsx.
import './Home.css'
import Sections from '../components/Sections.jsx'

/* @content */
const content = {
  "sections": [
    {
      "type": "hero",
      "eyebrow": "Gather around something good",
      "title": "Fresh from our oven to your table",
      "subtitle": "Vijay Digital Studio bakes and cooks in small batches with local ingredients, every single day.",
      "primary": {
        "label": "See the menu",
        "to": "/contact"
      },
      "secondary": {
        "label": "Learn more",
        "to": "/"
      },
      "note": "",
      "variant": "split",
      "highlights": [
        "Baked every morning",
        "Local ingredients",
        "Made with care",
        "Orders for any occasion"
      ],
      "stats": [
        {
          "value": "7am",
          "label": "First batch out"
        },
        {
          "value": "100%",
          "label": "Baked on site"
        },
        {
          "value": "25+",
          "label": "Local suppliers"
        }
      ]
    },
    {
      "type": "features",
      "eyebrow": "Why Vijay Digital Studio",
      "title": "Everything you need, nothing you don't",
      "subtitle": "",
      "items": [
        {
          "icon": "coffee",
          "title": "Baked every morning",
          "text": "Everything on the counter was made today, before sunrise."
        },
        {
          "icon": "leaf",
          "title": "Local ingredients",
          "text": "Flour, dairy and produce come from farms within an hour of the kitchen."
        },
        {
          "icon": "heart",
          "title": "Made with care",
          "text": "Recipes passed down and refined, never rushed."
        },
        {
          "icon": "gift",
          "title": "Orders for any occasion",
          "text": "Birthdays, offices and weddings. Tell us the date and we handle the rest."
        },
        {
          "icon": "clock",
          "title": "Open early",
          "text": "Come by before work. The first batch is out at seven."
        },
        {
          "icon": "users",
          "title": "A neighbourhood favourite",
          "text": "Our regulars know the staff by name and we know their order."
        }
      ],
      "columns": 3
    },
    {
      "type": "cards",
      "eyebrow": "From the oven",
      "title": "Today's favourites",
      "subtitle": "",
      "variant": "product",
      "columns": 3,
      "items": [
        {
          "emoji": "🥐",
          "title": "Butter Croissant",
          "text": "Laminated by hand over two days.",
          "price": "$4.00",
          "tag": "Classic"
        },
        {
          "emoji": "🍞",
          "title": "Sourdough Loaf",
          "text": "Slow-fermented with a crisp, blistered crust.",
          "price": "$9.00",
          "tag": "Daily"
        },
        {
          "emoji": "🧁",
          "title": "Cardamom Bun",
          "text": "Soft, sticky and fragrant with fresh spice.",
          "price": "$4.50",
          "tag": "Favourite"
        },
        {
          "emoji": "☕",
          "title": "Flat White",
          "text": "Double shot with silky steamed milk.",
          "price": "$4.20",
          "tag": "Coffee"
        },
        {
          "emoji": "🍓",
          "title": "Seasonal Fruit Tart",
          "text": "Almond cream and whatever is ripe today.",
          "price": "$6.50",
          "tag": "Seasonal"
        },
        {
          "emoji": "🥧",
          "title": "Savoury Pie",
          "text": "Flaky pastry with a hearty daily filling.",
          "price": "$7.50",
          "tag": "Lunch"
        }
      ]
    },
    {
      "type": "testimonials",
      "eyebrow": "Loved by customers",
      "title": "What people say",
      "subtitle": "",
      "items": [
        {
          "quote": "The best croissant I have had outside of Paris, and I come every Saturday.",
          "name": "Anika Rao",
          "role": "Regular"
        },
        {
          "quote": "They made our wedding cake and it was the talk of the day.",
          "name": "Daniel Wu",
          "role": "Customer"
        },
        {
          "quote": "Friendly staff, fresh bread and fair prices. What more could you ask for?",
          "name": "Marta Silva",
          "role": "Neighbour"
        }
      ]
    },
    {
      "type": "cta",
      "title": "Let's make something with Vijay Digital Studio",
      "text": "Join today. It takes a minute to get started.",
      "primary": {
        "label": "See the menu",
        "to": "/contact"
      },
      "secondary": {
        "label": "Learn more",
        "to": "/"
      }
    }
  ]
}
/* @end */

export default function Home() {
  return (
    <div className="home">
      <Sections items={content.sections} />
    </div>
  )
}
