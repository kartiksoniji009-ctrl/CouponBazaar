import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ShieldCheck, CheckCircle2, Smartphone, Loader2 } from 'lucide-react';
import { QRCodeCanvas } from 'qrcode.react';
import toast from 'react-hot-toast';

const PaymentModal = ({ isOpen, onClose, amount, brandName, onSuccess }) => {
  const [isProcessing, setIsProcessing] = useState(false);
  const [isPaid, setIsPaid] = useState(false);
  const [utr, setUtr] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);
  
  // Audio Reference
  const audioRef = useRef(null);

  const MY_UPI_ID = "7733954138@ybl"; 
  const MY_NAME = "CouponBazaar";
  const upiLink = `upi://pay?pa=${MY_UPI_ID}&pn=${MY_NAME}&am=${amount}&cu=INR`;

  // Sound Preload: Page load hote hi sound background mein load ho jayega
  useEffect(() => {
    audioRef.current = new Audio('https://www.myinstants.com/media/sounds/abhi-maza-aayega.mp3');
    audioRef.current.preload = 'auto'; 
    audioRef.current.load(); 
  }, []);

  const playSuccessSound = () => {
    if (audioRef.current) {
      audioRef.current.currentTime = 0; // Reset to start
      audioRef.current.volume = 0.8; 
      audioRef.current.play().catch(e => {
        console.log("Browser ne sound block kiya:", e);
      });
    }
  };

  const handleVerifyUTR = async () => {
    if (!utr || utr.length !== 12 || isNaN(utr)) {
      return toast.error("Please enter a valid 12-digit UTR number");
    }

    setIsVerifying(true);

    try {
      const res = await fetch('/api/verify-utr', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ utr, amount })
      });
      const data = await res.json();

      if (data.verified) {
        setIsVerifying(false);
        setIsProcessing(true); 
        
        // Sound Play
        playSuccessSound(); 

        setTimeout(() => {
          setIsProcessing(false);
          setIsPaid(true); 
          setTimeout(() => {
            onSuccess(); 
          }, 2000);
        }, 2000);
      } else {
        toast.error(data.message || "Invalid UTR. Please check your UPI app.");
        setIsVerifying(false);
      }
    } catch (err) {
      toast.error("Verification error. Please try again.");
      setIsVerifying(false);
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 backdrop-blur-md px-4 py-10 overflow-y-auto">
        <motion.div initial={{ scale: 0.95, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.95, y: 20 }} className="w-full max-w-sm bg-white rounded-3xl shadow-[0_20px_60px_rgba(0,0,0,0.5)] overflow-hidden relative">
          
          {isProcessing ? (
             <div className="w-full flex flex-col items-center justify-center py-24 px-6 bg-white relative">
                <div className="relative w-24 h-24 mb-6">
                  <div className="absolute inset-0 border-[4px] border-slate-100 rounded-full"></div>
                  <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }} className="absolute inset-0 border-[4px] border-blue-500 rounded-full border-t-transparent"></motion.div>
                  <ShieldCheck className="absolute inset-0 m-auto text-blue-500 w-10 h-10 animate-pulse" />
                </div>
                <h3 className="text-2xl font-black text-slate-800">Verifying Payment...</h3>
                <p className="text-slate-500 mt-2 text-sm font-medium">Checking bank servers...</p>
             </div>
          ) : isPaid ? (
             <div className="w-full flex flex-col items-center justify-center py-24 px-6 bg-white relative">
                <CheckCircle2 className="w-24 h-24 text-green-500 mb-6 animate-bounce" />
                <h3 className="text-2xl font-black text-slate-800">Payment Successful!</h3>
                <p className="text-slate-500 mt-2 text-sm font-medium">Generating your coupon...</p>
             </div>
          ) : (
            <>
              <div className="bg-slate-900 p-6 text-center relative">
                <button onClick={onClose} className="absolute top-4 right-4 text-slate-400 hover:text-white bg-white/10 p-1.5 rounded-full"><X size={18}/></button>
                <div className="w-10 h-10 bg-cyan-500/20 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Smartphone className="w-5 h-5 text-cyan-400" />
                </div>
                <h3 className="text-xl font-bold text-white mb-1">Scan & Pay</h3>
                <p className="text-slate-400 text-sm">{brandName}</p>
                <h2 className="text-3xl font-black text-cyan-400 mt-2">₹{amount}</h2>
              </div>

              <div className="p-6 bg-white flex flex-col items-center">
                <div className="bg-white p-2 rounded-2xl border-2 border-slate-200 shadow-sm mb-3">
                  <QRCodeCanvas value={upiLink} size={160} bgColor={"#ffffff"} fgColor={"#000000"} level={"H"} includeMargin={true} />
                </div>
                
                <p className="text-xs text-slate-500 mb-6 text-center font-medium">
                  Scan & pay using any UPI app. Then enter the 12-digit UTR number below.
                </p>

                <div className="w-full border-t border-slate-200 pt-5">
                  <label className="block text-sm font-bold text-slate-700 mb-2">Enter UTR / Reference No.</label>
                  <input 
                    type="text" 
                    placeholder="e.g. 123456789012" 
                    value={utr} 
                    onChange={(e) => setUtr(e.target.value.replace(/\D/g, '').slice(0, 12))}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-3 text-slate-800 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 focus:outline-none font-mono text-center tracking-[0.2em] text-lg" 
                  />
                  
                  <button 
                    onClick={handleVerifyUTR} 
                    disabled={isVerifying}
                    className="w-full mt-3 py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl transition-all shadow-[0_8px_20px_rgba(37,99,235,0.3)] flex items-center justify-center gap-2 text-md disabled:opacity-50"
                  >
                    {isVerifying ? <><Loader2 className="animate-spin" size={20}/> Verifying...</> : "Verify & Get Coupon"}
                  </button>
                </div>
              </div>
            </>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default PaymentModal;