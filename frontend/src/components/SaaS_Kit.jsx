import React from 'react';

export const Stats = () => (
    <div className="w-full flex justify-center py-10 bg-base-200">
        <div className="stats shadow bg-base-100">
            <div className="stat">
                <div className="stat-figure text-primary">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="inline-block w-8 h-8 stroke-current"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path></svg>
                </div>
                <div className="stat-title">Total Signups</div>
                <div className="stat-value text-primary">25.6K</div>
                <div className="stat-desc">21% more than last month</div>
            </div>
            <div className="stat">
                <div className="stat-figure text-secondary">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="inline-block w-8 h-8 stroke-current"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
                </div>
                <div className="stat-title">Page Views</div>
                <div className="stat-value text-secondary">2.6M</div>
                <div className="stat-desc">14% more than last month</div>
            </div>
            <div className="stat">
                <div className="stat-figure text-accent">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="inline-block w-8 h-8 stroke-current"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"></path></svg>
                </div>
                <div className="stat-value">86%</div>
                <div className="stat-title">Conversion Rate</div>
                <div className="stat-desc text-secondary">Optimized funnel</div>
            </div>
        </div>
    </div>
);

export const HeroModern = () => (
    <div className="hero min-h-[70vh] bg-base-200">
        <div className="hero-content flex-col lg:flex-row-reverse gap-10 w-full max-w-6xl">
            <img src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=600&q=80" className="max-w-sm lg:max-w-md rounded-2xl shadow-2xl" alt="SaaS Dashboard Analytics preview" />
            <div>
                <h1 className="text-5xl font-bold">Launch faster than ever.</h1>
                <p className="py-6 text-xl opacity-80 leading-relaxed">Our beautiful boilerplate code gets your MVP off the ground in minutes, not months. Focus on iterating your product, not reinventing UI elements.</p>
                <div className="flex gap-4">
                    <button className="btn btn-primary btn-lg">Start Free Trial</button>
                    <button className="btn btn-outline btn-lg hidden sm:flex">Documentation</button>
                </div>
            </div>
        </div>
    </div>
);

export const PricingTable = () => (
    <div className="w-full py-16 px-4 bg-base-100">
        <h2 className="text-3xl font-bold text-center mb-10">Clear, Simple Pricing</h2>
        <div className="flex flex-col lg:flex-row justify-center items-center gap-8">
            <div className="card w-80 bg-base-100 shadow-xl border border-base-200">
                <div className="card-body items-center text-center">
                    <h2 className="card-title text-2xl">Starter</h2>
                    <p className="text-4xl font-bold my-4">$15 <span className="text-lg font-normal opacity-50">/mo</span></p>
                    <ul className="text-left w-full space-y-2 mb-6 opacity-80">
                        <li>✓ 10 Projects</li>
                        <li>✓ Basic Analytics</li>
                        <li>✓ Email Support</li>
                    </ul>
                    <div className="card-actions w-full"><button className="btn btn-outline w-full">Current Plan</button></div>
                </div>
            </div>
            <div className="card w-80 bg-primary text-primary-content shadow-2xl scale-105 relative">
                <div className="badge badge-secondary absolute top-4 right-4 animate-bounce">Popular</div>
                <div className="card-body items-center text-center">
                    <h2 className="card-title text-2xl">Pro</h2>
                    <p className="text-4xl font-bold my-4">$39 <span className="text-lg font-normal opacity-70">/mo</span></p>
                    <ul className="text-left w-full space-y-2 mb-6">
                        <li>✓ Unlimited Projects</li>
                        <li>✓ Advanced Analytics</li>
                        <li>✓ Priority Support</li>
                        <li>✓ Custom Domain</li>
                    </ul>
                    <div className="card-actions w-full"><button className="btn btn-secondary w-full">Upgrade to Pro</button></div>
                </div>
            </div>
            <div className="card w-80 bg-base-100 shadow-xl border border-base-200">
                <div className="card-body items-center text-center">
                    <h2 className="card-title text-2xl">Enterprise</h2>
                    <p className="text-4xl font-bold my-4">$99 <span className="text-lg font-normal opacity-50">/mo</span></p>
                    <ul className="text-left w-full space-y-2 mb-6 opacity-80">
                        <li>✓ Everything in Pro</li>
                        <li>✓ Dedicated Account Manager</li>
                        <li>✓ 24/7 Phone Support</li>
                    </ul>
                    <div className="card-actions w-full"><button className="btn btn-outline w-full">Contact Sales</button></div>
                </div>
            </div>
        </div>
    </div>
);

export const ChatInterface = () => (
    <div className="w-full max-w-2xl mx-auto py-10 px-4">
        <h2 className="text-3xl font-bold text-center mb-10">AI Customer Support Example</h2>
        <div className="bg-base-200 border border-base-300 rounded-2xl p-6 shadow-inner min-h-[400px] flex flex-col justify-end">
            <div className="chat chat-start">
                <div className="chat-image avatar">
                    <div className="w-10 rounded-full">
                        <img alt="User avatar" src="https://i.pravatar.cc/150?u=12" />
                    </div>
                </div>
                <div className="chat-header">User <time className="text-xs opacity-50">10:45 AM</time></div>
                <div className="chat-bubble chat-bubble-primary">Hello, how do I integrate the API into my next.js project?</div>
            </div>
            <div className="chat chat-end mt-4">
                <div className="chat-image avatar">
                    <div className="w-10 rounded-full ring ring-emerald-500 ring-offset-base-100 ring-offset-2">
                        <div className="bg-emerald-500 text-neutral-content w-full h-full flex items-center justify-center font-bold text-xl">AI</div>
                    </div>
                </div>
                <div className="chat-header">Support Bot <time className="text-xs opacity-50">10:46 AM</time></div>
                <div className="chat-bubble chat-bubble-secondary">I can help with that! You simply need to npm install our SDK and wrap your application in our Provider component. Here is a quick code snippet...</div>
                <div className="chat-footer opacity-50 text-xs mt-1">Delivered</div>
            </div>
        </div>
    </div>
);

export const Timeline = () => (
    <div className="w-full flex flex-col items-center py-16 bg-base-100 px-4">
        <h2 className="text-3xl font-bold text-center mb-10">Project Roadmap</h2>
        <ul className="timeline timeline-vertical lg:timeline-horizontal max-w-5xl">
            <li>
                <div className="timeline-start timeline-box">Phase 1</div>
                <div className="timeline-middle">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5 text-primary"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z" clipRule="evenodd" /></svg>
                </div>
                <div className="timeline-end font-medium">Alpha Design</div>
                <hr className="bg-primary" />
            </li>
            <li>
                <hr className="bg-primary" />
                <div className="timeline-start font-medium text-right mt-1">Beta Launch</div>
                <div className="timeline-middle">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5 text-primary"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z" clipRule="evenodd" /></svg>
                </div>
                <div className="timeline-end timeline-box">Phase 2</div>
                <hr className="bg-primary" />
            </li>
            <li>
                <hr className="bg-primary" />
                <div className="timeline-start timeline-box">Phase 3</div>
                <div className="timeline-middle">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z" clipRule="evenodd" /></svg>
                </div>
                <div className="timeline-end font-medium opacity-50">Public Release</div>
            </li>
        </ul>
    </div>
);

export const Testimonials = () => (
    <div className="w-full py-16 bg-base-200">
        <h2 className="text-3xl font-bold text-center mb-10">Trusted by Developers</h2>
        <div className="flex flex-wrap justify-center gap-6 px-4">
            <div className="card w-96 bg-base-100 shadow-xl border border-base-300">
                <div className="card-body">
                    <p className="italic text-lg">"This SaaS kit changed my entire workflow. Highly recommended! We launched 3 weeks faster."</p>
                    <div className="flex items-center gap-4 mt-6">
                        <div className="avatar"><div className="w-12 rounded-full"><img src="https://i.pravatar.cc/150?u=a" alt="Avatar" /></div></div>
                        <div>
                            <h4 className="font-bold">Alice Johnson</h4>
                            <span className="text-sm opacity-50">CEO, TechCorp</span>
                        </div>
                    </div>
                </div>
            </div>
            <div className="card w-96 bg-base-100 shadow-xl border border-base-300">
                <div className="card-body">
                    <p className="italic text-lg">"The best investment we've made this year. Super intuitive interface and amazing component coverage."</p>
                    <div className="flex items-center gap-4 mt-6">
                        <div className="avatar"><div className="w-12 rounded-full"><img src="https://i.pravatar.cc/150?u=b" alt="Avatar" /></div></div>
                        <div>
                            <h4 className="font-bold">Mark Spencer</h4>
                            <span className="text-sm opacity-50">Product Manager</span>
                        </div>
                    </div>
                </div>
            </div>
            <div className="card w-96 bg-base-100 shadow-xl border border-base-300">
                <div className="card-body">
                    <p className="italic text-lg">"Beautiful dark mode support right out of the box. Tailwind and DaisyUI are a match made in heaven."</p>
                    <div className="flex items-center gap-4 mt-6">
                        <div className="avatar"><div className="w-12 rounded-full"><img src="https://i.pravatar.cc/150?u=c" alt="Avatar" /></div></div>
                        <div>
                            <h4 className="font-bold">Sarah Williams</h4>
                            <span className="text-sm opacity-50">Senior Engineer</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
);

export const FAQ = () => (
    <div className="w-full max-w-3xl mx-auto py-16 px-4">
        <h2 className="text-3xl font-bold text-center mb-10">Frequently Asked Questions</h2>
        <div className="join join-vertical w-full bg-base-100 shadow-xl">
            <div className="collapse collapse-plus join-item border border-base-300">
                <input type="radio" name="faq-accordion" defaultChecked />
                <div className="collapse-title text-xl font-medium">How do I get started with the integrations?</div>
                <div className="collapse-content"><p className="opacity-80">Simply sign up for an account, grab your API key from the dashboard, and follow our quickstart tutorial in the docs.</p></div>
            </div>
            <div className="collapse collapse-plus join-item border border-base-300">
                <input type="radio" name="faq-accordion" />
                <div className="collapse-title text-xl font-medium">What is your refund policy?</div>
                <div className="collapse-content"><p className="opacity-80">We offer a 30-day money-back guarantee. No questions asked. We want you to be fully satisfied with the product.</p></div>
            </div>
            <div className="collapse collapse-plus join-item border border-base-300">
                <input type="radio" name="faq-accordion" />
                <div className="collapse-title text-xl font-medium">Does this framework support both dark and light modes?</div>
                <div className="collapse-content"><p className="opacity-80">Yes! Because we use semantic color names like bg-base-100 and text-primary, flipping themes is completely instantaneous and automatic.</p></div>
            </div>
        </div>
    </div>
);

export const Steps = () => (
    <div className="w-full flex flex-col items-center py-16 px-4 bg-base-200">
        <h2 className="text-3xl font-bold text-center mb-10">How It Works</h2>
        <ul className="steps steps-vertical lg:steps-horizontal w-full max-w-4xl text-lg font-medium">
            <li className="step step-primary">Sign Up</li>
            <li className="step step-primary">Select Components</li>
            <li className="step step-primary">Generate Code</li>
            <li className="step">Deploy App</li>
        </ul>
    </div>
);

export const Carousel = () => (
    <div className="w-full py-16 overflow-hidden bg-base-100 flex flex-col items-center">
        <h2 className="text-3xl font-bold text-center mb-10">Dashboard Previews</h2>
        <div className="carousel rounded-box w-full max-w-4xl shadow-2xl bg-base-300 p-2">
            <div className="carousel-item w-full">
                <img src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1000&q=80" className="w-full object-cover rounded-xl opacity-90 hover:opacity-100 transition" alt="View 1" />
            </div>
            <div className="carousel-item w-full">
                <img src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1000&q=80" className="w-full object-cover rounded-xl opacity-90 hover:opacity-100 transition" alt="View 2" />
            </div>
        </div>
        <div className="flex justify-center w-full py-2 gap-2 mt-4">
            <div className="badge badge-primary badge-xs"></div>
            <div className="badge badge-accent badge-xs"></div>
        </div>
    </div>
);

export const Drawer = () => (
    <div className="w-full py-16 px-4 flex justify-center bg-base-200">
        <div className="drawer lg:drawer-open shadow-2xl rounded-2xl border border-base-300 w-full max-w-5xl h-[500px]">
            <input id="my-drawer-2" type="checkbox" className="drawer-toggle" />
            <div className="drawer-content flex flex-col items-center justify-center bg-base-100 p-10 relative">
                {/* Page content here */}
                <label htmlFor="my-drawer-2" className="btn btn-circle btn-primary drawer-button lg:hidden absolute top-4 left-4">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="inline-block w-6 h-6 stroke-current"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path></svg>
                </label>
                <h3 className="text-3xl font-bold mb-4 text-center">Main App Workspace</h3>
                <p className="opacity-70 text-center max-w-md">This layout demonstrates a side drawer navigation which stays open on desktop and collapses on mobile.</p>
            </div>
            <div className="drawer-side h-full">
                <label htmlFor="my-drawer-2" aria-label="close sidebar" className="drawer-overlay"></label>
                <ul className="menu p-4 w-64 min-h-full bg-base-200 text-base-content font-medium gap-2">
                    {/* Sidebar content here */}
                    <div className="text-xl font-bold text-primary mb-6 mt-2 ml-2 tracking-wide">BrandName</div>
                    <li><a className="active">Dashboard</a></li>
                    <li><a>Projects</a></li>
                    <li><a>Analytics</a></li>
                    <li className="mt-8 text-xs font-semibold uppercase opacity-50 ml-4 mb-2">Settings</li>
                    <li><a>Profile</a></li>
                    <li><a>Billing</a></li>
                </ul>
            </div>
        </div>
    </div>
);
