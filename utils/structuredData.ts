// Structured Data (Schema.org) helpers for SEO

export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "Brand Bird Agency",
  "alternateName": "Brand Bird",
  "url": "https://brandbird.com",
  "logo": "https://brandbird.com/logos/Brand%20Bird@4x.png",
  "description": "Digital marketing and web development agency specializing in brand strategy, SEO, and business growth solutions.",
  "address": {
    "@type": "PostalAddress",
    "addressCountry": "Nepal"
  },
  "sameAs": [
    "https://twitter.com/brandbird",
    "https://facebook.com/brandbird",
    "https://linkedin.com/company/brandbird"
  ],
  "contactPoint": {
    "@type": "ContactPoint",
    "contactType": "Customer Service",
    "availableLanguage": ["English"]
  }
};

export const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "name": "Brand Bird Agency",
  "url": "https://brandbird.com",
  "description": "Where brands take flight - Digital marketing, website development, and SEO services.",
  "publisher": {
    "@type": "Organization",
    "name": "Brand Bird Agency"
  }
};

export const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "name": "Brand Bird Agency",
  "image": "https://brandbird.com/logos/Brand%20Bird@4x.png",
  "description": "Professional digital marketing and web development services.",
  "@id": "https://brandbird.com",
  "url": "https://brandbird.com",
  "telephone": "",
  "priceRange": "$$",
  "address": {
    "@type": "PostalAddress",
    "addressCountry": "Nepal"
  },
  "openingHoursSpecification": {
    "@type": "OpeningHoursSpecification",
    "dayOfWeek": [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday"
    ],
    "opens": "09:00",
    "closes": "18:00"
  }
};

export const createServiceSchema = (serviceName: string, description: string) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  "serviceType": serviceName,
  "provider": {
    "@type": "Organization",
    "name": "Brand Bird Agency"
  },
  "description": description,
  "areaServed": {
    "@type": "Country",
    "name": "Worldwide"
  }
});

export const createBreadcrumbSchema = (items: { name: string; url: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": items.map((item, index) => ({
    "@type": "ListItem",
    "position": index + 1,
    "name": item.name,
    "item": item.url
  }))
});

export const createArticleSchema = (
  title: string,
  description: string,
  image: string,
  datePublished: string,
  dateModified: string,
  author: string = "Brand Bird Agency"
) => ({
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": title,
  "description": description,
  "image": image,
  "datePublished": datePublished,
  "dateModified": dateModified,
  "author": {
    "@type": "Organization",
    "name": author
  },
  "publisher": {
    "@type": "Organization",
    "name": "Brand Bird Agency",
    "logo": {
      "@type": "ImageObject",
      "url": "https://brandbird.com/logos/Brand%20Bird@4x.png"
    }
  }
});

export const createPersonSchema = (
  name: string,
  jobTitle: string,
  description: string,
  image?: string
) => ({
  "@context": "https://schema.org",
  "@type": "Person",
  "name": name,
  "jobTitle": jobTitle,
  "description": description,
  ...(image && { "image": image }),
  "worksFor": {
    "@type": "Organization",
    "name": "Brand Bird Agency"
  }
});

export const faqSchema = (faqs: { question: string; answer: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": faqs.map(faq => ({
    "@type": "Question",
    "name": faq.question,
    "acceptedAnswer": {
      "@type": "Answer",
      "text": faq.answer
    }
  }))
});
