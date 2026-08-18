"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ShieldCheck, FileText } from "lucide-react";

interface PolicyModalProps {
  type: "privacy" | "terms" | null;
  onClose: () => void;
}

export const PolicyModal: React.FC<PolicyModalProps> = ({ type, onClose }) => {
  if (!type) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-[#07080B]/90 backdrop-blur-xl"
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 10 }}
          className="relative z-50 w-full max-w-2xl bg-[#0F131C] border border-white/[0.1] rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl my-8 max-h-[85vh] overflow-y-auto text-[#F2EFE9]"
        >
          <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
            <div className="flex items-center gap-2.5">
              {type === "privacy" ? (
                <ShieldCheck size={20} className="text-[#10B981]" />
              ) : (
                <FileText size={20} className="text-[#06B6D4]" />
              )}
              <h3 className="font-serif text-xl sm:text-2xl font-medium">
                {type === "privacy" ? "Privacy Policy" : "Terms of Service"}
              </h3>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 rounded-full bg-white/[0.05] text-[#9BA5B4] hover:text-white"
            >
              <X size={18} />
            </button>
          </div>

          {type === "privacy" ? (
            <div className="space-y-4 text-xs sm:text-sm font-sans text-[#9BA5B4] leading-relaxed">
              <span className="text-[11px] font-mono text-[#D4AF37] block uppercase tracking-wider">
                Last updated: 2026
              </span>
              <div>
                <h4 className="font-serif text-base text-[#F2EFE9] mb-1">1. Information Collection</h4>
                <p>
                  We collect information when you register for programs, inquire about admissions, or subscribe to circulars at SF Academy of Excellence. This includes student and parent names, contact numbers, email addresses, and academic grade preferences.
                </p>
              </div>
              <div>
                <h4 className="font-serif text-base text-[#F2EFE9] mb-1">2. Use of Information</h4>
                <p>
                  The collected data is used exclusively to facilitate admissions, schedule counseling sessions, provide curriculum circulars, and manage academic records. We never sell or transfer your personal information to outside parties.
                </p>
              </div>
              <div>
                <h4 className="font-serif text-base text-[#F2EFE9] mb-1">3. Data Security</h4>
                <p>
                  We implement robust electronic safeguards to protect student and parent personal information submitted through our online portals.
                </p>
              </div>
              <div>
                <h4 className="font-serif text-base text-[#F2EFE9] mb-1">4. Contact Us</h4>
                <p>
                  For any questions regarding this policy, reach us at <span className="text-[#10B981]">sfacademy.2026@gmail.com</span> or visit our campus at No 116, M G Road, Muthialpet, Pondicherry-605003.
                </p>
              </div>
            </div>
          ) : (
            <div className="space-y-4 text-xs sm:text-sm font-sans text-[#9BA5B4] leading-relaxed">
              <span className="text-[11px] font-mono text-[#D4AF37] block uppercase tracking-wider">
                Last updated: 2026
              </span>
              <div>
                <h4 className="font-serif text-base text-[#F2EFE9] mb-1">1. Acceptance of Terms</h4>
                <p>
                  By accessing the SF Academy of Excellence portal, you agree to comply with our academic conduct, admission guidelines, and digital policies.
                </p>
              </div>
              <div>
                <h4 className="font-serif text-base text-[#F2EFE9] mb-1">2. Use of Content</h4>
                <p>
                  All curriculum descriptions, syllabi, photography, and marks data on this site are the intellectual property of SF Academy of Excellence. Unauthorized replication is strictly prohibited.
                </p>
              </div>
              <div>
                <h4 className="font-serif text-base text-[#F2EFE9] mb-1">3. Admission Policy</h4>
                <p>
                  Submission of an online application does not automatically guarantee admission. Final enrollment is subject to seat availability, document verification, and academic interaction.
                </p>
              </div>
              <div>
                <h4 className="font-serif text-base text-[#F2EFE9] mb-1">4. Limitation of Liability</h4>
                <p>
                  SF Academy of Excellence maintains accurate, up-to-date program information, but reserves the right to modify schedules or course modules as required for academic excellence.
                </p>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
