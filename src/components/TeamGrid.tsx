"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function TeamGrid({ contactInfo, isInView }: any) {
  const [selectedMember, setSelectedMember] = useState<any>(null);

  return (
    <>
      {/* GRID */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {contactInfo.map((member: any, index: number) => (
          <motion.div
            key={member.title}
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: index * 0.15, duration: 0.6 }}
            whileHover={{ y: -8 }}
            className="group relative rounded-2xl overflow-hidden bg-white/5 backdrop-blur-xl border border-white/10 shadow-lg hover:shadow-2xl transition-all duration-500"
          >
            {/* Image */}
            <div className="relative h-[340px] w-full overflow-hidden">
              <img
                src={String(member.image)}
                alt={member.title}
                className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
            </div>

            {/* Content */}
            <div className="absolute bottom-0 p-6 text-white w-full">
              <div className="flex justify-between gap-1">
                <h3 className="text-lg font-semibold">{member.name}</h3>
                <h4 className="font-medium bg-black/50 py-1 px-4 rounded-md">{member.title}</h4>
              </div>
          
              <p className="text-sm text-white/80 mt-1 line-clamp-2">
                {member.content}
              </p>

              {/* BIO BUTTON */}
              <button
                onClick={() => setSelectedMember(member)}
                className="mt-4 text-xs px-4 py-2 rounded-full bg-white text-black font-medium hover:bg-gray-200 transition"
              >
                View Bio
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* MODAL */}
      <AnimatePresence>
        {selectedMember && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedMember(null)}
          >
            {/* Modal Card */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 40 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 40 }}
              transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl max-h-[90vh] bg-white rounded-3xl shadow-2xl flex flex-col overflow-hidden"
            >
              {/* Header Image */}
              <div className="h-56 sm:h-64 w-full flex-shrink-0">
                <img
                  src={String(selectedMember.image)}
                  alt={selectedMember.title}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Scrollable Body */}
              <div className="p-6 sm:p-8 overflow-y-auto">
                <h2 className="text-2xl font-bold mb-4">
                  {selectedMember.name}
                </h2>

                <p className="text-gray-600 leading-relaxed text-sm whitespace-pre-line">
                  {selectedMember.subtext}
                </p>

                <button
                  onClick={() => setSelectedMember(null)}
                  className="mt-8 px-6 py-2 rounded-full bg-black text-white text-sm hover:bg-gray-800 transition"
                >
                  Close
                </button>
              </div>

              {/* Floating Close Icon */}
              <button
                onClick={() => setSelectedMember(null)}
                className="absolute top-4 right-4 bg-black/70 text-white w-9 h-9 rounded-full flex items-center justify-center hover:bg-black"
              >
                ✕
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}