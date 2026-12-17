// @brahm-sitekit v1: this page is generated from the content block below.
// Edit the words in place, or ask the Studio to change them. Layout and styling live in src/components/Sections.jsx.
import './Contact.css'
import Sections from '../components/Sections.jsx'

/* @content */
const content = {
  "sections": [
    {
      "type": "pagehead",
      "eyebrow": "Contact",
      "title": "Let's talk",
      "subtitle": "Questions, ideas or feedback? Send a message and a real person will reply within one business day."
    },
    {
      "type": "contact",
      "eyebrow": "",
      "title": "Send us a message",
      "subtitle": "We read everything and reply within one business day.",
      "details": [
        {
          "icon": "mail",
          "label": "Email",
          "value": "hello@vijaydigitalstudio.com"
        },
        {
          "icon": "phone",
          "label": "Phone",
          "value": "+1 (555) 014-2290"
        },
        {
          "icon": "pin",
          "label": "Visit",
          "value": "214 Market Street, Suite 5, Portland, OR"
        },
        {
          "icon": "clock",
          "label": "Hours",
          "value": "Mon to Fri, 9am to 6pm"
        }
      ],
      "topics": [
        "Order ahead",
        "Custom cake",
        "Catering",
        "Something else"
      ],
      "submit": "Send message",
      "thanks": "Thank you. Your message is on its way and we will reply within one business day."
    },
    {
      "type": "faq",
      "eyebrow": "FAQ",
      "title": "Questions, answered",
      "subtitle": "",
      "items": [
        {
          "q": "Do you take custom orders?",
          "a": "Yes. Cakes and large orders need 72 hours notice. Message us with the date and details."
        },
        {
          "q": "Are there vegan or gluten-free options?",
          "a": "We bake vegan and gluten-free items daily. Ask at the counter for today's list."
        },
        {
          "q": "Can I order ahead for pickup?",
          "a": "Absolutely. Send your order by email or phone and it will be ready when you arrive."
        },
        {
          "q": "Where do you source ingredients?",
          "a": "Mostly from farms and mills within an hour of our kitchen."
        }
      ]
    }
  ]
}
/* @end */

export default function Contact() {
  return (
    <div className="contact">
      <Sections items={content.sections} />
    </div>
  )
}
