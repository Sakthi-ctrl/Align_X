"use client";

import React, { useState } from "react";

type RoleCard = {
  id: number;
  title: string;
  image: string;
  shadowClass: string;
  delay: string;
  iconA: React.ReactNode;
  iconB: React.ReactNode;
};

export default function RoleSelector() {
  const [activeCard, setActiveCard] = useState<number | null>(null);

  const roles: RoleCard[] = [
    {
      id: 0,
      title: "Channel Sales",
      image: "/Channel-Sales.png",
      shadowClass: "hover:shadow-[0_24px_44px_rgba(47,95,222,0.26),_0_6px_14px_rgba(47,95,222,0.12)] active-card:shadow-[0_24px_44px_rgba(47,95,222,0.26)]",
      delay: "0s",
      iconA: (
        /* Sparks Icon A */
        <svg className="w-6 h-6 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
        </svg>
      ),
      iconB: (
        /* Target Icon B */
        <svg className="w-7 h-7 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="10" />
          <circle cx="12" cy="12" r="6" />
          <circle cx="12" cy="12" r="2" />
        </svg>
      )
    },
    {
      id: 1,
      title: "Partner Managers",
      image: "/Partner-Manager.png",
      shadowClass: "hover:shadow-[0_24px_44px_rgba(124,58,237,0.26),_0_6px_14px_rgba(124,58,237,0.12)] active-card:shadow-[0_24px_44px_rgba(124,58,237,0.26)]",
      delay: "1.5s",
      iconA: (
        /* Handshake/Users Icon A */
        <svg className="w-6 h-6 text-purple-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      ),
      iconB: (
        /* Chat Icon B */
        <svg className="w-6 h-6 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
        </svg>
      )
    },
    {
      id: 2,
      title: "Platform Admins",
      image: "/Platform-Admin.png",
      shadowClass: "hover:shadow-[0_24px_44px_rgba(5,150,105,0.26),_0_6px_14px_rgba(5,150,105,0.12)] active-card:shadow-[0_24px_44px_rgba(5,150,105,0.26)]",
      delay: "3s",
      iconA: (
        /* Shield Icon A */
        <svg className="w-6 h-6 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      ),
      iconB: (
        /* Cog Icon B */
        <svg className="w-6 h-6 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      )
    },
    {
      id: 3,
      title: "Executives",
      image: "/Executives.png",
      shadowClass: "hover:shadow-[0_24px_44px_rgba(249,115,22,0.26),_0_6px_14px_rgba(249,115,22,0.12)] active-card:shadow-[0_24px_44px_rgba(249,115,22,0.26)]",
      delay: "4.5s",
      iconA: (
        /* Chart Icon A */
        <svg className="w-6 h-6 text-orange-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
        </svg>
      ),
      iconB: (
        /* Briefcase Icon B */
        <svg className="w-6 h-6 text-orange-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      )
    }
  ];

  return (
    <section className="py-20 bg-white" id="teams">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div className="max-w-[460px]">
            <h2 className="text-3xl lg:text-4xl font-extrabold text-[#101c36] leading-tight mb-4">
              Built for <span className="text-[#2f5fde]">every role</span>. For any channel workflow.
            </h2>
            <p className="text-[#5b6478] text-sm lg:text-base leading-relaxed">
              From the partner manager registering a deal to the executive reading the revenue trend, AlignX ChannelOS fits the way each role already works.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {roles.map((role) => {
            const isActive = activeCard === role.id;
            return (
              <div
                key={role.id}
                className={`relative overflow-hidden rounded-[24px] aspect-[2/3] cursor-pointer group transition-all duration-500 ease-out select-none border-0 bg-transparent ${role.shadowClass} ${isActive ? "translate-y-[-12px] scale-[1.02] active-card" : ""}`}
                onClick={() => setActiveCard(isActive ? null : role.id)}
              >
                {/* Visual Card Image */}
                <img
                  src={role.image}
                  alt={role.title}
                  className="w-full h-full object-cover scale-[1.06] group-hover:scale-[1.11] transition-transform duration-500 ease-out will-change-transform"
                />

                {/* Floating Decorative Icon A (diagonal animation: top-left to bottom-right) */}
                <div
                  className="absolute top-6 left-6 opacity-40 hover:opacity-100 hover:scale-110 transition-all duration-300 pointer-events-auto will-change-transform animate-[floatCrossA_8s_ease-in-out_infinite]"
                  style={{ animationDelay: role.delay }}
                >
                  {role.iconA}
                </div>

                {/* Floating Decorative Icon B (diagonal animation: top-right to bottom-left) */}
                <div
                  className="absolute top-8 right-8 opacity-30 hover:opacity-100 hover:scale-110 transition-all duration-300 pointer-events-auto will-change-transform animate-[floatCrossB_8s_ease-in-out_infinite]"
                  style={{ animationDelay: role.delay }}
                >
                  {role.iconB}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
