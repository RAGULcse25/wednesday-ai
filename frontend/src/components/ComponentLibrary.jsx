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
                <div className="stat-value">86%</div>
                <div className="stat-title">Conversion Rate</div>
                <div className="stat-desc text-secondary">Optimized funnel</div>
            </div>
        </div>
    </div>
);

export const FAQ = () => (
    <div className="w-full max-w-3xl mx-auto py-16 px-4">
        <h2 className="text-3xl font-bold text-center mb-8">Frequently Asked Questions</h2>
        <div className="join join-vertical w-full bg-base-100 shadow-xl">
            <div className="collapse collapse-arrow join-item border border-base-300">
                <input type="radio" name="faq-accordion" defaultChecked />
                <div className="collapse-title text-xl font-medium">How do I get started?</div>
                <div className="collapse-content"><p>Simply sign up for an account and follow the onboarding wizard. It takes less than 2 minutes!</p></div>
            </div>
            <div className="collapse collapse-arrow join-item border border-base-300">
                <input type="radio" name="faq-accordion" />
                <div className="collapse-title text-xl font-medium">What is your refund policy?</div>
                <div className="collapse-content"><p>We offer a 30-day money-back guarantee. No questions asked.</p></div>
            </div>
            <div className="collapse collapse-arrow join-item border border-base-300">
                <input type="radio" name="faq-accordion" />
                <div className="collapse-title text-xl font-medium">Do you offer 24/7 support?</div>
                <div className="collapse-content"><p>Yes, our enterprise plan includes 24/7 dedicated support. Standard plans receive 24-48 hr support.</p></div>
            </div>
        </div>
    </div>
);

export const Testimonials = () => (
    <div className="w-full py-16 bg-base-200">
        <h2 className="text-3xl font-bold text-center mb-10">What Our Users Say</h2>
        <div className="flex flex-wrap justify-center gap-6 px-4">
            <div className="card w-96 bg-base-100 shadow-xl">
                <div className="card-body">
                    <p>"This product changed my entire workflow. Highly recommended!"</p>
                    <div className="flex items-center gap-4 mt-4">
                        <div className="avatar"><div className="w-12 rounded-full"><img src="https://i.pravatar.cc/150?u=1" alt="Avatar" /></div></div>
                        <div>
                            <h4 className="font-bold">Alice Johnson</h4>
                            <span className="text-sm opacity-50">CEO, TechCorp</span>
                        </div>
                    </div>
                </div>
            </div>
            <div className="card w-96 bg-base-100 shadow-xl">
                <div className="card-body">
                    <p>"The best investment we've made this year. Super intuitive interface."</p>
                    <div className="flex items-center gap-4 mt-4">
                        <div className="avatar"><div className="w-12 rounded-full"><img src="https://i.pravatar.cc/150?u=2" alt="Avatar" /></div></div>
                        <div>
                            <h4 className="font-bold">Mark Spencer</h4>
                            <span className="text-sm opacity-50">Product Manager</span>
                        </div>
                    </div>
                </div>
            </div>
            <div className="card w-96 bg-base-100 shadow-xl">
                <div className="card-body">
                    <p>"Exceptional support and a feature-rich platform."</p>
                    <div className="flex items-center gap-4 mt-4">
                        <div className="avatar"><div className="w-12 rounded-full"><img src="https://i.pravatar.cc/150?u=3" alt="Avatar" /></div></div>
                        <div>
                            <h4 className="font-bold">Sarah Williams</h4>
                            <span className="text-sm opacity-50">Freelancer</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
);

export const PricingTable = () => (
    <div className="w-full py-16 px-4 bg-base-100">
        <h2 className="text-3xl font-bold text-center mb-10">Simple, Transparent Pricing</h2>
        <div className="flex flex-col lg:flex-row justify-center items-center gap-8">
            <div className="card w-80 bg-base-100 shadow-xl border border-base-200">
                <div className="card-body items-center text-center">
                    <h2 className="card-title text-2xl">Free</h2>
                    <p className="text-4xl font-bold my-4">$0 <span className="text-lg font-normal opacity-50">/mo</span></p>
                    <ul className="text-left w-full space-y-2 mb-6 opacity-80">
                        <li>✓ Basic features</li>
                        <li>✓ 1 User</li>
                        <li>✓ Community Support</li>
                    </ul>
                    <div className="card-actions w-full"><button className="btn btn-outline w-full">Current Plan</button></div>
                </div>
            </div>
            <div className="card w-80 bg-primary text-primary-content shadow-2xl scale-105">
                <div className="card-body items-center text-center">
                    <div className="badge badge-secondary absolute -top-3">Most Popular</div>
                    <h2 className="card-title text-2xl">Pro</h2>
                    <p className="text-4xl font-bold my-4">$29 <span className="text-lg font-normal opacity-70">/mo</span></p>
                    <ul className="text-left w-full space-y-2 mb-6">
                        <li>✓ Advanced features</li>
                        <li>✓ Up to 5 Users</li>
                        <li>✓ Priority Support</li>
                    </ul>
                    <div className="card-actions w-full"><button className="btn btn-secondary w-full">Upgrade to Pro</button></div>
                </div>
            </div>
            <div className="card w-80 bg-base-100 shadow-xl border border-base-200">
                <div className="card-body items-center text-center">
                    <h2 className="card-title text-2xl">Enterprise</h2>
                    <p className="text-4xl font-bold my-4">$99 <span className="text-lg font-normal opacity-50">/mo</span></p>
                    <ul className="text-left w-full space-y-2 mb-6 opacity-80">
                        <li>✓ Unlimited everything</li>
                        <li>✓ Unlimited Users</li>
                        <li>✓ 24/7 Dedicated Support</li>
                    </ul>
                    <div className="card-actions w-full"><button className="btn btn-outline w-full">Contact Us</button></div>
                </div>
            </div>
        </div>
    </div>
);

export const Team = () => (
    <div className="w-full py-16 bg-base-200">
        <h2 className="text-3xl font-bold text-center mb-10">Meet Our Team</h2>
        <div className="flex flex-wrap justify-center gap-10 px-4 max-w-5xl mx-auto">
            <div className="flex flex-col items-center">
                <div className="avatar mb-4"><div className="w-24 rounded-full ring ring-primary ring-offset-base-100 ring-offset-2"><img src="https://i.pravatar.cc/150?u=4" alt="Team" /></div></div>
                <h3 className="font-bold text-lg">Jane Doe</h3>
                <p className="opacity-70">CEO & Founder</p>
            </div>
            <div className="flex flex-col items-center">
                <div className="avatar mb-4"><div className="w-24 rounded-full ring ring-secondary ring-offset-base-100 ring-offset-2"><img src="https://i.pravatar.cc/150?u=5" alt="Team" /></div></div>
                <h3 className="font-bold text-lg">John Smith</h3>
                <p className="opacity-70">CTO</p>
            </div>
            <div className="flex flex-col items-center">
                <div className="avatar mb-4"><div className="w-24 rounded-full ring ring-accent ring-offset-base-100 ring-offset-2"><img src="https://i.pravatar.cc/150?u=6" alt="Team" /></div></div>
                <h3 className="font-bold text-lg">Emily Davis</h3>
                <p className="opacity-70">Lead Designer</p>
            </div>
            <div className="flex flex-col items-center">
                <div className="avatar mb-4"><div className="w-24 rounded-full ring ring-info ring-offset-base-100 ring-offset-2"><img src="https://i.pravatar.cc/150?u=7" alt="Team" /></div></div>
                <h3 className="font-bold text-lg">Michael Brown</h3>
                <p className="opacity-70">Senior Developer</p>
            </div>
        </div>
    </div>
);

export const Steps = () => (
    <div className="w-full flex flex-col items-center py-16 px-4 bg-base-100">
        <h2 className="text-3xl font-bold text-center mb-10">How It Works</h2>
        <ul className="steps steps-vertical lg:steps-horizontal w-full max-w-4xl">
            <li className="step step-primary">Register</li>
            <li className="step step-primary">Choose plan</li>
            <li className="step">Purchase</li>
            <li className="step">Receive Product</li>
        </ul>
    </div>
);

export const HeroModern = () => (
    <div className="hero min-h-[70vh] bg-base-200">
        <div className="hero-content flex-col lg:flex-row-reverse gap-10 w-full max-w-6xl">
            <img src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=80" className="max-w-sm lg:max-w-md rounded-2xl shadow-2xl" alt="Hero" />
            <div>
                <h1 className="text-5xl font-bold">Build Faster. Scale Better.</h1>
                <p className="py-6 text-xl opacity-80 leading-relaxed">Our platform provides all the tools you need to launch your next big idea within minutes. Stop reinventing the wheel and focus on what matters.</p>
                <div className="flex gap-4">
                    <button className="btn btn-primary btn-lg">Get Started Free</button>
                    <button className="btn btn-outline btn-lg hidden sm:flex">View Demo</button>
                </div>
            </div>
        </div>
    </div>
);

export const CallToAction = () => (
    <div className="w-full bg-primary text-primary-content py-20 text-center">
        <div className="max-w-md mx-auto px-4">
            <h2 className="text-4xl font-bold mb-4">Ready to dive in?</h2>
            <p className="mb-8 text-lg opacity-90">Start your free trial today and experience the difference immediately.</p>
            <button className="btn btn-secondary btn-wide btn-lg shadow-lg">Create Account</button>
        </div>
    </div>
);
