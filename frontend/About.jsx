import React from "react";

const stats = [
    { value: "50K+", label: "Happy Customers" },
    { value: "200+", label: "Premium Brands" },
    { value: "10K+", label: "Products" },
    { value: "4.8★", label: "Average Rating" },
];

const teamMembers = [
    {
        name: "Arjun Mehta",
        role: "Founder & CEO",
        bio: "Footwear enthusiast with 15 years in retail and e-commerce.",
        initials: "AM",
        color: "bg-slate-800",
    },
    {
        name: "Priya Sharma",
        role: "Head of Curation",
        bio: "Former buyer at major fashion houses across Europe and India.",
        initials: "PS",
        color: "bg-stone-600",
    },
    {
        name: "Rohan Verma",
        role: "Customer Experience",
        bio: "Dedicated to ensuring every shopper finds their perfect pair.",
        initials: "RV",
        color: "bg-neutral-700",
    },
];

const values = [
    {
        icon: (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                    d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
        ),
        title: "Authenticity",
        desc: "Every product is 100% genuine, sourced directly from authorized brand distributors.",
    },
    {
        icon: (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                    d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 00-3.213-9.193 2.056 2.056 0 00-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 00-10.026 0 1.106 1.106 0 00-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h-12" />
            </svg>
        ),
        title: "Fast Delivery",
        desc: "Pan-India shipping with express delivery options across 500+ cities.",
    },
    {
        icon: (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                    d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182m0-4.991v4.99" />
            </svg>
        ),
        title: "Easy Returns",
        desc: "Hassle-free 30-day return policy — no questions asked.",
    },
    {
        icon: (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                    d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" />
            </svg>
        ),
        title: "Expert Support",
        desc: "Our shoe specialists are available 7 days a week to help you find the perfect fit.",
    },
];

const About = () => {
    return (
        <div className="min-h-screen bg-white">

            {/* Hero */}
            <section className="bg-gray-950 text-white py-24 px-6">
                <div className="max-w-4xl mx-auto text-center">
                    <span className="inline-block text-xs tracking-[0.25em] uppercase text-gray-400 mb-4 border border-gray-700 px-4 py-1 rounded-full">
                        Our Story
                    </span>
                    <h1 className="text-5xl md:text-6xl font-bold tracking-tight mb-6 leading-tight">
                        Step into
                        <span className="block text-gray-300">Something Better</span>
                    </h1>
                    <p className="text-gray-400 text-lg max-w-2xl mx-auto leading-relaxed">
                        ShoeVista was born from a simple belief — that finding the perfect pair of shoes
                        should be effortless, joyful, and affordable for every family across India.
                    </p>
                </div>
            </section>

            {/* Stats */}
            <section className="border-b border-gray-100">
                <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4">
                    {stats.map((s, i) => (
                        <div
                            key={i}
                            className={`py-10 px-6 text-center ${i < stats.length - 1 ? 'border-r border-gray-100' : ''}`}
                        >
                            <p className="text-4xl font-bold text-gray-900 mb-1">{s.value}</p>
                            <p className="text-sm text-gray-500 tracking-wide uppercase">{s.label}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Mission */}
            <section className="max-w-5xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-16 items-center">
                <div>
                    <span className="text-xs tracking-[0.2em] uppercase text-gray-400 mb-3 block">Who We Are</span>
                    <h2 className="text-3xl font-bold text-gray-900 mb-5 leading-snug">
                        India's Most Trusted Online Footwear Destination
                    </h2>
                    <p className="text-gray-600 leading-relaxed mb-4">
                        Founded in Gurgaon, Haryana, ShoeVista curates premium footwear from the world's
                        leading brands — Adidas, Puma, Skechers, and more — for men, women, and children.
                        We bridge the gap between global style and Indian value.
                    </p>
                    <p className="text-gray-600 leading-relaxed">
                        From high-performance running shoes to everyday sneakers and elegant casuals,
                        every product on our platform passes through rigorous quality checks before
                        reaching your doorstep.
                    </p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                    {["Adidas", "Puma", "Skechers", "Nike"].map((brand) => (
                        <div
                            key={brand}
                            className="border border-gray-200 rounded-xl p-6 text-center hover:border-gray-400 hover:shadow-sm transition-all duration-200"
                        >
                            <span className="text-lg font-semibold text-gray-800">{brand}</span>
                        </div>
                    ))}
                </div>
            </section>

            {/* Values */}
            <section className="bg-gray-50 py-20 px-6">
                <div className="max-w-5xl mx-auto">
                    <div className="text-center mb-14">
                        <span className="text-xs tracking-[0.2em] uppercase text-gray-400 mb-3 block">What Drives Us</span>
                        <h2 className="text-3xl font-bold text-gray-900">Our Core Values</h2>
                    </div>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {values.map((v, i) => (
                            <div
                                key={i}
                                className="bg-white rounded-2xl p-7 border border-gray-100 hover:shadow-md transition-all duration-200 group"
                            >
                                <div className="text-gray-700 mb-4 group-hover:text-gray-900 transition-colors">
                                    {v.icon}
                                </div>
                                <h3 className="font-semibold text-gray-900 mb-2">{v.title}</h3>
                                <p className="text-gray-500 text-sm leading-relaxed">{v.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Team */}
            <section className="max-w-5xl mx-auto px-6 py-20">
                <div className="text-center mb-14">
                    <span className="text-xs tracking-[0.2em] uppercase text-gray-400 mb-3 block">The People</span>
                    <h2 className="text-3xl font-bold text-gray-900">Meet the Team</h2>
                </div>
                <div className="grid sm:grid-cols-3 gap-8">
                    {teamMembers.map((member, i) => (
                        <div key={i} className="text-center group">
                            <div className={`w-20 h-20 ${member.color} rounded-full flex items-center justify-center mx-auto mb-4`}>
                                <span className="text-white font-semibold text-lg">{member.initials}</span>
                            </div>
                            <h3 className="font-semibold text-gray-900">{member.name}</h3>
                            <p className="text-sm text-gray-400 mb-2">{member.role}</p>
                            <p className="text-sm text-gray-500 leading-relaxed">{member.bio}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* CTA */}
            <section className="bg-gray-950 text-white py-16 px-6">
                <div className="max-w-2xl mx-auto text-center">
                    <h2 className="text-3xl font-bold mb-4">Ready to Find Your Pair?</h2>
                    <p className="text-gray-400 mb-8 leading-relaxed">
                        Explore our latest collection and enjoy free shipping on orders above ₹999.
                    </p>
                    <a
                        href="/"
                        className="inline-block bg-white text-gray-900 font-semibold px-8 py-3 rounded-full hover:bg-gray-100 transition-colors duration-200"
                    >
                        Shop Now
                    </a>
                </div>
            </section>
        </div>
    );
};

export default About;
