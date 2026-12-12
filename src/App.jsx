import React, { useState, useRef, useEffect } from 'react';
import { 
  MapPin, Package, Clock, CheckCircle, Car, User, 
  PlusCircle, ArrowRight, HeartHandshake, MessageCircle, 
  Send, ArrowLeft, Info, Home, ShieldCheck, Loader2,
  ShoppingCart, Utensils, Pill, Hammer, MoreHorizontal,
  Route, Filter, Camera as CameraIcon, LogOut, Phone, Bell, Flag, Trash2, AlertTriangle, X,
  Download, Lock, Scale, Award, RotateCcw, XCircle, Calendar, Image as ImageIcon, Sparkles, Globe
} from 'lucide-react';

// Firebase Imports
import { initializeApp } from 'firebase/app';
import { 
  getAuth, onAuthStateChanged, signOut, 
  createUserWithEmailAndPassword, signInWithEmailAndPassword,
  sendEmailVerification, sendPasswordResetEmail, deleteUser
} from 'firebase/auth';
import { 
  getFirestore, doc, setDoc, updateDoc, onSnapshot, 
  collection, addDoc, deleteDoc, query, where, getDocs
} from 'firebase/firestore';
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';
import { App as CapApp } from '@capacitor/app';
import { defineCustomElements } from '@ionic/pwa-elements/loader';
import LandingPage from './components/LandingPage';
import LegalModal from './components/LegalModal';
import { TripForm, TripCard } from './components/CommuterTrips';

defineCustomElements(window);

const firebaseConfig = {
  apiKey: "AIzaSyDP1eeFMzdwO15AeyXMucpvbo6KNjdzGfA",
  authDomain: "byabudet.firebaseapp.com",
  projectId: "byabudet",
  storageBucket: "byabudet.firebasestorage.app",
  messagingSenderId: "534154862104",
  appId: "1:534154862104:web:0c53201d90a6ee6aa2ed6d",
  measurementId: "G-K8QQP55TL3"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const appId = typeof __app_id !== 'undefined' ? __app_id : 'default-byabudet-app';

const CATEGORIES = [
  { id: 'All', label: 'All', icon: Filter },
  { id: 'Groceries', label: 'Groceries', icon: ShoppingCart },
  { id: 'Food', label: 'Restaurant', icon: Utensils },
  { id: 'Medicine', label: 'OTC Medicine', icon: Pill },
  { id: 'Tools', label: 'Tools/Hardware', icon: Hammer },
  { id: 'Other', label: 'Other Needs', icon: MoreHorizontal }
];

const ImageLightbox = ({ imageUrl, onClose }) => {
  if (!imageUrl) return null;
  return (
    <div className="fixed inset-0 z-[100] bg-black/95 flex flex-col items-center justify-center p-4 animate-in fade-in" onClick={onClose}>
      <button onClick={onClose} className="absolute top-6 right-6 text-white p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors">
        <X size={24} />
      </button>
      <img src={imageUrl} alt="Verification" className="max-w-full max-h-[85vh] object-contain rounded-xl shadow-2xl" onClick={(e) => e.stopPropagation()} />
      <p className="text-white/60 text-sm mt-4 font-medium flex items-center gap-1"><ShieldCheck size={16}/> Verified User Photo</p>
    </div>
  );
};

const NEEDED_BY_OPTIONS = [
  { id: 'Today', en: 'Today', sv: 'Idag' },
  { id: 'This Evening', en: 'This Evening', sv: 'Ikväll' },
  { id: 'Tomorrow', en: 'Tomorrow', sv: 'Imorgon' },
  { id: 'This Week', en: 'This Week', sv: 'Denna vecka' },
  { id: 'Flexible', en: 'Flexible', sv: 'Flexibel' }
];

const compressImageFile = (file, maxDim = 800, quality = 0.72) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = reject;
    reader.onload = () => {
      const img = new Image();
      img.onerror = reject;
      img.onload = () => {
        const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', quality));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });

const getPublicAreaLabel = (fullLocation, explicitArea) => {
  if (explicitArea && explicitArea.trim()) return explicitArea.trim();
  if (!fullLocation) return '';
  const parts = fullLocation.split(',').map(p => p.trim()).filter(Boolean);
  return parts.length > 1 ? parts[parts.length - 1] : parts[0];
};

const RequestForm = ({ onSubmit, onCancel, userHome, prefill = null, lang = 'en' }) => {
  const isSv = lang === 'sv';
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Groceries');
  const [neededBy, setNeededBy] = useState('Today');
  const [pickupArea, setPickupArea] = useState(prefill?.pickupArea || '');
  const [pickupAddress, setPickupAddress] = useState('');
  const [dropoffArea, setDropoffArea] = useState(prefill?.dropoffArea || '');
  const [dropoffAddress, setDropoffAddress] = useState(userHome || '');
  const [items, setItems] = useState(prefill?.note || '');

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ 
      title, 
      category, 
      neededBy,
      pickupArea: pickupArea.trim(),
      pickupAddress: pickupAddress.trim(),
      dropoffArea: dropoffArea.trim(),
      dropoffAddress: dropoffAddress.trim(),
      pickup: `${pickupAddress.trim()}, ${pickupArea.trim()}`, 
      dropoff: `${dropoffAddress.trim()}, ${dropoffArea.trim()}`, 
      items 
    });
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded-2xl shadow-sm border border-teal-100 mb-6 relative overflow-hidden animate-in fade-in slide-in-from-top-4 duration-300">
      <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-teal-400 to-emerald-400"></div>
      <h3 className="text-xl font-bold mb-1 text-slate-800 mt-2">Ask for a Favor</h3>
      <p className="text-sm text-slate-500 mb-5">A verified neighbor heading your way can securely accept this.</p>
      
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">Category</label>
          <select required className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-teal-500 outline-none transition-all text-sm" value={category} onChange={e => setCategory(e.target.value)}>
            {CATEGORIES.filter(c => c.id !== 'All').map(c => (
              <option key={c.id} value={c.id}>{c.label}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">What do you need?</label>
          <input required type="text" placeholder="e.g., Pick up 2 pizzas" className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-teal-500 outline-none transition-all text-sm" value={title} onChange={e => setTitle(e.target.value)} />
        </div>
        
        <div className="p-3 bg-slate-50 border border-slate-100 rounded-xl space-y-3">
          <label className="block text-sm font-semibold text-slate-700">Pickup Location</label>
          <div className="flex gap-2">
            <input required type="text" placeholder="City/Area (e.g., Skellefteå)" className="w-1/2 p-3 bg-white border border-slate-200 rounded-lg focus:ring-2 focus:ring-teal-500 outline-none transition-all text-sm" value={pickupArea} onChange={e => setPickupArea(e.target.value)} />
            <input required type="text" placeholder="Address (e.g., Storgatan 12)" className="w-1/2 p-3 bg-white border border-slate-200 rounded-lg focus:ring-2 focus:ring-teal-500 outline-none transition-all text-sm" value={pickupAddress} onChange={e => setPickupAddress(e.target.value)} />
          </div>
        </div>

        <div className="p-3 bg-slate-50 border border-slate-100 rounded-xl space-y-3">
          <label className="block text-sm font-semibold text-slate-700">Dropoff Location</label>
          <div className="flex gap-2">
            <input required type="text" placeholder="City/Area (e.g., Boliden)" className="w-1/2 p-3 bg-white border border-slate-200 rounded-lg focus:ring-2 focus:ring-teal-500 outline-none transition-all text-sm" value={dropoffArea} onChange={e => setDropoffArea(e.target.value)} />
            <input required type="text" placeholder="Address (e.g., Zinkvägen 2)" className="w-1/2 p-3 bg-white border border-slate-200 rounded-lg focus:ring-2 focus:ring-teal-500 outline-none transition-all text-sm" value={dropoffAddress} onChange={e => setDropoffAddress(e.target.value)} />
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1.5">
            {isSv ? 'Behövs senast' : 'Needed By'}
          </label>
          <div className="flex flex-wrap gap-1.5">
            {NEEDED_BY_OPTIONS.map(opt => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setNeededBy(opt.id)}
                className={`px-3 py-1.5 rounded-full text-xs font-bold border transition-colors ${
                  neededBy === opt.id
                    ? 'bg-teal-600 text-white border-teal-600'
                    : 'bg-slate-50 text-slate-600 border-slate-200 hover:border-teal-300'
                }`}
              >
                {isSv ? opt.sv : opt.en}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">Details & Instructions</label>
          <textarea required rows="2" placeholder="Order number, alternative items..." className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-teal-500 outline-none transition-all text-sm resize-none" value={items} onChange={e => setItems(e.target.value)}></textarea>
        </div>

        <div className="bg-amber-50 border border-amber-200/70 rounded-xl p-3 flex items-start gap-2.5 text-xs text-amber-900">
          <AlertTriangle size={16} className="text-amber-600 flex-shrink-0 mt-0.5" />
          <div>
            <p className="font-bold">Community Safety & Privacy</p>
            <p className="text-amber-800 mt-0.5 leading-relaxed">
              No alcohol, tobacco/snus, prescription medicine, or illegal goods. Only your city/area is public — exact street addresses stay hidden until a neighbor accepts.
            </p>
          </div>
        </div>
        
        <div className="flex gap-3 pt-4">
          <button type="button" onClick={onCancel} className="flex-1 py-3 px-4 bg-slate-100 text-slate-700 rounded-xl text-sm font-medium hover:bg-slate-200 transition-colors">Cancel</button>
          <button type="submit" className="flex-1 py-3 px-4 bg-teal-600 text-white rounded-xl text-sm font-medium hover:bg-teal-700 transition-colors shadow-sm flex items-center justify-center gap-2">
            <ShieldCheck size={18} /> Post Request
          </button>
        </div>
      </div>
    </form>
  );
};

const RequestCard = ({
  req,
  user,
  helperCounts = {},
  onAccept,
  onChat,
  onDeliver,
  onCancelRequest,
  onUnassign,
  onThankHelper,
  onReport,
  hasUnread,
  onPhotoClick,
  lang = 'en'
}) => {
  const isSv = lang === 'sv';
  const isMyRequest = req.requesterId === user?.uid;
  const isMyTask = req.driverId === user?.uid;
  const canSeeExactAddress = isMyRequest || isMyTask;
  const displayPickup = canSeeExactAddress ? req.pickup : getPublicAreaLabel(req.pickup, req.pickupArea);
  const displayDropoff = canSeeExactAddress ? req.dropoff : getPublicAreaLabel(req.dropoff, req.dropoffArea);
  const catData = CATEGORIES.find(c => c.id === req.category) || CATEGORIES[CATEGORIES.length - 1];
  const CatIcon = catData.icon;
  const requesterHelpCount = helperCounts[req.requesterId] || 0;
  const driverHelpCount = req.driverId ? (helperCounts[req.driverId] || 0) : 0;
  const neededByObj = NEEDED_BY_OPTIONS.find(o => o.id === req.neededBy);
  const neededByLabel = neededByObj ? (isSv ? neededByObj.sv : neededByObj.en) : req.neededBy;

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-5 hover:shadow-md transition-all duration-200 relative overflow-hidden flex flex-col h-full">
      <div className="flex justify-between items-start mb-4">
        <div className="flex items-center gap-3">
          <div 
            className={`w-10 h-10 rounded-full bg-slate-100 border border-slate-200 flex flex-shrink-0 items-center justify-center overflow-hidden ${req.requesterPhoto ? 'cursor-pointer hover:opacity-80 ring-2 ring-transparent hover:ring-teal-200 transition-all' : ''}`}
            onClick={(e) => {
              if (req.requesterPhoto && onPhotoClick) {
                e.stopPropagation();
                onPhotoClick(req.requesterPhoto);
              }
            }}
          >
            {req.requesterPhoto ? (
              <img src={req.requesterPhoto} alt={req.requesterName} className="w-full h-full object-cover" />
            ) : (
              <User size={20} className="text-slate-400" />
            )}
          </div>
          <div>
            <h4 className="font-bold text-slate-800 text-base leading-tight">{req.title}</h4>
            <div className="flex items-center gap-1.5 flex-wrap mt-0.5">
              <p className="text-xs text-slate-500">
                {req.requesterName} {isMyRequest ? (isSv ? '(Du)' : '(You)') : ''}
              </p>
              {requesterHelpCount > 0 && (
                <span className="inline-flex items-center gap-0.5 text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-teal-50 text-teal-700 border border-teal-100">
                  <Award size={10} /> {isSv ? `Hjälpt ${requesterHelpCount}` : `Helped ${requesterHelpCount}`}
                </span>
              )}
            </div>
          </div>
        </div>
        
        <div className="flex flex-col items-end gap-2">
          <div className="bg-slate-50 border border-slate-100 px-2 py-1 rounded-lg flex flex-col items-center justify-center">
            <CatIcon size={16} className="text-teal-600 mb-0.5" />
            <span className="text-[9px] font-semibold text-slate-500 uppercase tracking-wider">{req.category}</span>
          </div>
          {!isMyRequest && req.status === 'pending' && (
            <button onClick={() => {
              if (window.confirm("Report this request for illegal or inappropriate content?")) {
                onReport(req.id);
              }
            }} className="text-slate-300 hover:text-red-500 transition-colors" title="Report Request">
              <Flag size={14} />
            </button>
          )}
        </div>
      </div>

      <div className="mb-4 flex flex-wrap items-center gap-2">
        {req.status === 'pending' && (
           <div className="bg-amber-50 text-amber-600 font-semibold px-3 py-1 rounded-full text-xs flex items-center gap-1 border border-amber-100">
             <Clock size={12} /> {isSv ? 'Väntar på hjälp' : 'Waiting for help'}
           </div>
        )}
        {req.status === 'accepted' && (
           <div className="bg-teal-50 text-teal-700 font-semibold px-3 py-1 rounded-full text-xs flex items-center gap-1 border border-teal-100">
             <Car size={12} /> {isSv ? 'På väg' : 'On the way'} ({isMyTask ? (isSv ? 'Du' : 'You') : req.driverName})
             {!isMyTask && driverHelpCount > 0 && (
               <span className="ml-1 inline-flex items-center gap-0.5 text-[10px] bg-white/80 px-1.5 py-0.5 rounded-full text-teal-700">
                 <Award size={10} /> {driverHelpCount}
               </span>
             )}
           </div>
        )}
        {req.status === 'delivered' && (
           <div className="bg-slate-100 text-slate-600 font-semibold px-3 py-1 rounded-full text-xs flex items-center gap-1">
             <CheckCircle size={12} /> {isSv ? 'Slutförd' : 'Completed'}
           </div>
        )}
        {req.status === 'cancelled' && (
           <div className="bg-red-50 text-red-600 font-semibold px-3 py-1 rounded-full text-xs flex items-center gap-1 border border-red-100">
             <XCircle size={12} /> {isSv ? 'Avbruten' : 'Cancelled'}
           </div>
        )}
        {neededByLabel && req.status !== 'delivered' && req.status !== 'cancelled' && (
           <div className="bg-slate-100 text-slate-600 font-semibold px-2.5 py-1 rounded-full text-xs flex items-center gap-1">
             <Calendar size={11} className="text-teal-600" /> {neededByLabel}
           </div>
        )}
        {req.thanked && (
           <div className="bg-emerald-50 text-emerald-700 font-semibold px-2.5 py-1 rounded-full text-xs flex items-center gap-1 border border-emerald-100">
             <Sparkles size={11} /> {isSv ? 'Tackad av granne!' : 'Thanked by neighbor!'}
           </div>
        )}
      </div>

      <div className="space-y-3 mb-5 bg-slate-50 p-3 rounded-xl border border-slate-100">
        <div className="flex items-start text-sm text-slate-600">
          <div className="mr-3 mt-0.5 text-slate-400"><MapPin size={16} /></div>
          <div>
            <span className="font-medium text-slate-700">{displayPickup}</span>
            <span className="block text-xs text-slate-400 uppercase tracking-wider mt-0.5">Pickup</span>
          </div>
        </div>
        
        <div className="ml-[7px] border-l-2 border-dashed border-slate-200 h-3 my-1"></div>

        <div className="flex items-start text-sm text-slate-600">
          <div className="mr-3 mt-0.5 text-slate-400"><Home size={16} /></div>
          <div>
            <span className="font-medium text-slate-700">{displayDropoff}</span>
            <span className="block text-xs text-slate-400 uppercase tracking-wider mt-0.5">Dropoff</span>
          </div>
        </div>

        {!canSeeExactAddress && (
          <div className="pt-2 border-t border-slate-200/70 flex items-center gap-1.5 text-[11px] font-medium text-slate-400">
            <Lock size={12} className="text-teal-600 flex-shrink-0" />
            Exact street addresses are revealed after accepting
          </div>
        )}
      </div>

      <div className="text-sm text-slate-600 mb-5 pl-2 border-l-2 border-teal-500 italic">
        "{req.items}"
      </div>

      <div className="border-t border-slate-100 pt-4 mt-auto flex flex-wrap gap-2">
        {!isMyRequest && req.status === 'pending' && (
          <button onClick={() => onAccept(req.id)} className="w-full bg-teal-600 text-white px-4 py-3 rounded-xl text-sm font-bold hover:bg-teal-700 transition-colors shadow-sm flex justify-center items-center gap-2">
            <HeartHandshake size={18} /> {isSv ? 'Jag kan hjälpa med detta' : 'I can help with this'}
          </button>
        )}

        {isMyRequest && req.status === 'pending' && onCancelRequest && (
          <button
            onClick={() => {
              if (window.confirm(isSv ? 'Avbryt och ta bort denna förfrågan?' : 'Cancel and remove this request?')) {
                onCancelRequest(req);
              }
            }}
            className="w-full bg-red-50 text-red-600 border border-red-100 px-4 py-2.5 rounded-xl text-xs font-bold hover:bg-red-100 transition-colors flex justify-center items-center gap-1.5"
          >
            <XCircle size={15} /> {isSv ? 'Avbryt förfrågan' : 'Cancel Request'}
          </button>
        )}
        
        {req.status === 'accepted' && (isMyRequest || isMyTask) && (
          <>
            <button onClick={() => onChat(req.id)} className="relative flex-1 bg-slate-100 text-slate-800 px-4 py-3 rounded-xl text-sm font-semibold hover:bg-slate-200 transition-colors flex justify-center items-center gap-2">
              <MessageCircle size={18} className="text-teal-600" /> {isSv ? 'Chatt' : 'Chat'}
              {hasUnread && (
                <span className="absolute top-2 right-2 flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
                </span>
              )}
            </button>
            
            {isMyTask && (
              <>
                <button onClick={() => onDeliver(req.id)} className="flex-1 bg-emerald-600 text-white px-4 py-3 rounded-xl text-sm font-semibold hover:bg-emerald-700 transition-colors flex justify-center items-center gap-2">
                  <CheckCircle size={18} /> {isSv ? 'Klar' : 'Finish'}
                </button>
                {onUnassign && (
                  <button
                    onClick={() => {
                      if (window.confirm(isSv ? 'Släpp denna förfrågan tillbaka till flödet så att en annan granne kan hjälpa?' : 'Release this request back to the community feed?')) {
                        onUnassign(req.id);
                      }
                    }}
                    className="w-full bg-slate-50 text-slate-600 border border-slate-200 px-3 py-2 rounded-xl text-xs font-semibold hover:bg-slate-100 transition-colors flex justify-center items-center gap-1.5"
                  >
                    <RotateCcw size={13} /> {isSv ? 'Kan inte längre? Släpp tillbaka' : "Can't make it? Release back to feed"}
                  </button>
                )}
              </>
            )}

            {isMyRequest && onCancelRequest && (
              <button
                onClick={() => {
                  if (window.confirm(isSv ? 'Avbryt denna aktiva förfrågan? Din hjälpare kommer se att den är avbruten.' : 'Cancel this active request? Your helper will see it as cancelled.')) {
                    onCancelRequest(req);
                  }
                }}
                className="w-full bg-red-50 text-red-600 border border-red-100 px-3 py-2 rounded-xl text-xs font-semibold hover:bg-red-100 transition-colors flex justify-center items-center gap-1.5"
              >
                <XCircle size={13} /> {isSv ? 'Avbryt förfrågan' : 'Cancel Request'}
              </button>
            )}
          </>
        )}

        {isMyRequest && req.status === 'delivered' && !req.thanked && onThankHelper && (
          <button
            onClick={() => onThankHelper(req.id)}
            className="w-full bg-emerald-50 text-emerald-700 border border-emerald-200 px-4 py-2.5 rounded-xl text-xs font-bold hover:bg-emerald-100 transition-colors flex justify-center items-center gap-1.5"
          >
            <Sparkles size={14} /> {isSv ? 'Bekräfta mottaget & skicka tack' : 'Confirm Received & Say Thanks'}
          </button>
        )}
      </div>
    </div>
  );
};

const MessageThreadCard = ({ req, user, lastMsg, hasUnread, onClick, onPhotoClick }) => {
  const isMyRequest = req.requesterId === user?.uid;
  const otherName = isMyRequest ? req.driverName || 'Someone' : req.requesterName;
  const otherPhoto = isMyRequest ? req.driverPhoto : req.requesterPhoto;
  
  return (
    <div onClick={() => onClick(req.id)} className="bg-white rounded-2xl shadow-sm border border-slate-100 p-4 mb-3 hover:shadow-md transition-all duration-200 cursor-pointer flex items-center gap-4 relative overflow-hidden">
      <div 
        className={`w-12 h-12 rounded-full bg-slate-100 border border-slate-200 flex flex-shrink-0 items-center justify-center overflow-hidden ${otherPhoto ? 'cursor-pointer hover:opacity-80 ring-2 ring-transparent hover:ring-teal-200 transition-all' : 'text-teal-600 bg-teal-50 border-teal-100'}`}
        onClick={(e) => {
          if (otherPhoto && onPhotoClick) {
            e.stopPropagation();
            onPhotoClick(otherPhoto);
          }
        }}
      >
        {otherPhoto ? (
          <img src={otherPhoto} alt={otherName} className="w-full h-full object-cover" />
        ) : (
          <User size={24} />
        )}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex justify-between items-center mb-1">
          <h4 className="font-bold text-slate-800 truncate pr-2">{otherName}</h4>
        </div>
        <p className="text-xs font-semibold text-teal-600 mb-0.5 truncate">Re: {req.title}</p>
        <p className={`text-sm truncate ${hasUnread ? 'font-bold text-slate-800' : 'text-slate-500'}`}>
          {lastMsg ? (lastMsg.senderId === user?.uid ? `You: ${lastMsg.text}` : lastMsg.text) : 'No messages yet.'}
        </p>
      </div>
      {hasUnread && (
        <div className="w-3 h-3 bg-red-500 rounded-full flex-shrink-0 shadow-sm"></div>
      )}
    </div>
  );
};

const ChatView = ({ req, chatMessages, user, onBack, onSend, onPhotoClick, lang = 'en' }) => {
  const isSv = lang === 'sv';
  const [inputText, setInputText] = useState('');
  const [uploadingPhoto, setUploadingPhoto] = useState(false);
  const messagesEndRef = useRef(null);
  const photoInputRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatMessages]);

  const handleSend = (e) => {
    e.preventDefault();
    if (!inputText.trim()) return;
    onSend(req.id, inputText);
    setInputText('');
  };

  const handleReceiptPhoto = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingPhoto(true);
    try {
      const dataUrl = await compressImageFile(file, 800, 0.72);
      await onSend(req.id, inputText.trim() || (isSv ? 'Kvitto / foto' : 'Receipt / photo'), dataUrl);
      setInputText('');
    } catch (err) {
      console.error('Receipt photo error:', err);
      alert(isSv ? 'Kunde inte bifoga bilden.' : 'Could not attach image.');
    } finally {
      setUploadingPhoto(false);
      if (photoInputRef.current) photoInputRef.current.value = '';
    }
  };

  if (!req) return null;
  const isMyRequest = req.requesterId === user?.uid;
  const otherPersonName = isMyRequest ? req.driverName : req.requesterName;

  return (
    <div className="flex flex-col h-[calc(100vh-140px)] bg-slate-50 -mx-4 -mt-4 lg:mx-auto lg:mt-0 lg:w-full lg:max-w-4xl lg:rounded-2xl lg:overflow-hidden lg:border lg:border-slate-200 lg:shadow-sm lg:h-[calc(100vh-132px)]">
      <div className="bg-white px-4 py-3 border-b border-slate-200 flex items-center justify-between sticky top-0 z-10 shadow-sm">
        <div className="flex items-center">
          <button onClick={onBack} className="p-2 -ml-2 mr-2 text-slate-500 hover:bg-slate-100 rounded-full transition-colors">
            <ArrowLeft size={20} />
          </button>
          <div>
            <h2 className="font-bold text-slate-800 text-sm">{req.title}</h2>
            <p className="text-xs text-slate-500">{isSv ? 'Chattar med' : 'Chatting with'} {otherPersonName}</p>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {chatMessages.length === 0 ? (
           <div className="h-full flex flex-col items-center justify-center text-slate-400 space-y-3">
             <div className="bg-slate-100 p-4 rounded-full"><MessageCircle size={32} /></div>
             <p className="text-sm">{isSv ? 'Samordna leveransen med' : 'Coordinate delivery with'} {otherPersonName}</p>
           </div>
        ) : (
          chatMessages.map((msg) => {
            const isMe = msg.senderId === user?.uid;
            const date = new Date(msg.timestamp);
            const timeStr = date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
            
            return (
              <div key={msg.id} className={`flex flex-col ${isMe ? 'items-end' : 'items-start'}`}>
                <div className={`max-w-[85%] px-4 py-2.5 text-sm ${
                  isMe ? 'bg-teal-600 text-white rounded-2xl rounded-tr-sm' : 'bg-white border border-slate-200 text-slate-800 rounded-2xl rounded-tl-sm shadow-sm'
                }`}>
                  {msg.imageUrl && (
                    <img
                      src={msg.imageUrl}
                      alt="Shared attachment"
                      onClick={() => onPhotoClick && onPhotoClick(msg.imageUrl)}
                      className="rounded-xl max-h-52 w-auto object-cover mb-2 cursor-pointer hover:opacity-90 border border-black/10"
                    />
                  )}
                  {msg.text && <span>{msg.text}</span>}
                </div>
                <span className="text-[10px] text-slate-400 mt-1 px-1">{timeStr}</span>
              </div>
            );
          })
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="bg-white p-3 border-t border-slate-200">
        <form onSubmit={handleSend} className="flex gap-2 items-center relative">
          <input
            ref={photoInputRef}
            type="file"
            accept="image/*"
            onChange={handleReceiptPhoto}
            className="hidden"
          />
          <button
            type="button"
            disabled={uploadingPhoto}
            onClick={() => photoInputRef.current?.click()}
            title={isSv ? 'Skicka kvitto eller foto' : 'Attach receipt or photo'}
            className="p-2.5 bg-slate-100 text-slate-600 hover:bg-teal-50 hover:text-teal-600 rounded-full transition-colors flex-shrink-0 disabled:opacity-50"
          >
            {uploadingPhoto ? <Loader2 size={18} className="animate-spin" /> : <ImageIcon size={18} />}
          </button>
          <div className="flex-1 relative">
            <input 
              type="text" placeholder={isSv ? 'Skriv ett meddelande...' : 'Type a message...'}
              className="w-full bg-slate-100 border-none rounded-full px-4 py-3 pr-12 text-sm focus:ring-2 focus:ring-teal-500 outline-none"
              value={inputText} onChange={(e) => setInputText(e.target.value)}
            />
            <button type="submit" disabled={!inputText.trim()} className="absolute right-1.5 top-1.5 bottom-1.5 aspect-square bg-teal-600 text-white rounded-full flex items-center justify-center hover:bg-teal-700 disabled:opacity-50 transition-colors">
              <Send size={16} className="ml-0.5" />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

const ProfileView = ({ userData, myHelpCount = 0, onSave, onCancel, onDeleteAccount, onExportData, onOpenLegal, lang = 'en' }) => {
  const isSv = lang === 'sv';
  const [name, setName] = useState(userData?.name || '');
  const [phone, setPhone] = useState(userData?.phone || '');
  const [address, setAddress] = useState(userData?.address || '');
  const [commuteFrom, setCommuteFrom] = useState(userData?.commuteFrom || '');
  const [commuteTo, setCommuteTo] = useState(userData?.commuteTo || '');
  const [photoUrl, setPhotoUrl] = useState(userData?.photoUrl || '');
  const fileInputRef = useRef(null);

  const handleImageUpload = async () => {
    try {
      const image = await Camera.getPhoto({
        quality: 80,
        allowEditing: false,
        resultType: CameraResultType.DataUrl,
        source: CameraSource.Camera,
        width: 256,
        height: 256,
      });
      if (image && image.dataUrl) {
        setPhotoUrl(image.dataUrl);
      }
    } catch (e) {
      console.log('User cancelled or camera failed', e);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({ ...userData, name, phone, address, commuteFrom, commuteTo, photoUrl });
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 animate-in fade-in slide-in-from-bottom-4">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-slate-800">{isSv ? 'Redigera profil' : 'Edit Profile'}</h2>
        {myHelpCount > 0 && (
          <span className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-full bg-teal-50 text-teal-700 border border-teal-100">
            <Award size={14} /> {isSv ? `Hjälpt ${myHelpCount} grannar` : `Helped ${myHelpCount} neighbors`}
          </span>
        )}
      </div>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="flex justify-center mb-6">
          <div className="relative">
            <div className="w-20 h-20 bg-slate-100 rounded-full border-2 border-dashed border-slate-300 flex items-center justify-center overflow-hidden">
              {photoUrl ? <img src={photoUrl} alt="Preview" className="w-full h-full object-cover" /> : <User size={32} className="text-slate-400" />}
            </div>
            <div onClick={handleImageUpload} className="absolute bottom-0 right-0 bg-teal-600 text-white p-1.5 rounded-full border-2 border-white cursor-pointer hover:bg-teal-700">
              <CameraIcon size={14} />
            </div>
          </div>
        </div>
        
        <div>
          <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Photo URL (Optional)</label>
          <input type="text" placeholder="https://..." className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-teal-500 outline-none text-sm" value={photoUrl} onChange={e => setPhotoUrl(e.target.value)} />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Full Name</label>
            <input required type="text" className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-teal-500 outline-none text-sm" value={name} onChange={e => setName(e.target.value)} />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Phone Number</label>
            <input type="tel" className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-teal-500 outline-none text-sm" value={phone} onChange={e => setPhone(e.target.value)} />
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Home Area / Address</label>
          <input required type="text" className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-teal-500 outline-none text-sm" value={address} onChange={e => setAddress(e.target.value)} />
        </div>
        
        <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 space-y-3 mt-2">
          <p className="text-xs font-bold text-slate-600 flex items-center gap-1"><Route size={14} className="text-teal-500"/> Daily Commute</p>
          <div className="flex gap-2 items-center">
            <input type="text" placeholder="From" className="flex-1 p-2.5 bg-white border border-slate-200 rounded-lg text-xs outline-none" value={commuteFrom} onChange={e => setCommuteFrom(e.target.value)} />
            <ArrowRight size={14} className="text-slate-400" />
            <input type="text" placeholder="To" className="flex-1 p-2.5 bg-white border border-slate-200 rounded-lg text-xs outline-none" value={commuteTo} onChange={e => setCommuteTo(e.target.value)} />
          </div>
        </div>

        <div className="flex gap-3 pt-4">
          <button type="button" onClick={onCancel} className="flex-1 py-3 px-4 bg-slate-100 text-slate-700 rounded-xl text-sm font-medium hover:bg-slate-200 transition-colors">Cancel</button>
          <button type="submit" className="flex-1 py-3 px-4 bg-teal-600 text-white rounded-xl text-sm font-medium hover:bg-teal-700 transition-colors shadow-sm flex items-center justify-center gap-2">
            Save Changes
          </button>
        </div>
        
        <div className="border-t border-slate-100 pt-6 mt-6 space-y-3">
          <div className="flex items-center justify-center gap-4 text-xs font-semibold text-slate-500 pb-1">
            <button type="button" onClick={() => onOpenLegal('privacy')} className="hover:text-teal-600 underline flex items-center gap-1">
              <ShieldCheck size={13} /> Privacy Policy
            </button>
            <span className="text-slate-300">•</span>
            <button type="button" onClick={() => onOpenLegal('terms')} className="hover:text-teal-600 underline flex items-center gap-1">
              <Scale size={13} /> Terms of Service
            </button>
          </div>

          <button type="button" onClick={onExportData} className="w-full py-3 px-4 bg-slate-50 text-slate-700 rounded-xl text-sm font-bold hover:bg-slate-100 transition-colors flex items-center justify-center gap-2 border border-slate-200">
            <Download size={16} /> Download My Data (GDPR JSON)
          </button>

          <button type="button" onClick={() => {
            if (window.confirm("Are you sure you want to permanently delete your account, requests, and messages? This cannot be undone.")) {
              onDeleteAccount();
            }
          }} className="w-full py-3 px-4 bg-red-50 text-red-600 rounded-xl text-sm font-bold hover:bg-red-100 transition-colors flex items-center justify-center gap-2 border border-red-100">
            <Trash2 size={16} /> Delete Account & Data
          </button>
        </div>
      </form>
    </div>
  );
};

const AuthAndProfileFlow = ({ onSave, user, lang = 'en', onToggleLang }) => {
  const isSv = lang === 'sv';
  const [mode, setMode] = useState('landing'); 
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [showLegal, setShowLegal] = useState(null);
  
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [commuteFrom, setCommuteFrom] = useState('');
  const [commuteTo, setCommuteTo] = useState('');
  const [photoUrl, setPhotoUrl] = useState('');
  const fileInputRef = useRef(null);

  const handleImageUpload = async () => {
    try {
      const image = await Camera.getPhoto({
        quality: 80,
        allowEditing: false,
        resultType: CameraResultType.DataUrl,
        source: CameraSource.Camera,
        width: 256,
        height: 256,
      });
      if (image && image.dataUrl) {
        setPhotoUrl(image.dataUrl);
      }
    } catch (e) {
      console.log('User cancelled or camera failed', e);
    }
  };

  useEffect(() => {
    if (user) {
      if (!user.emailVerified) {
        setMode('verify');
      } else {
        setMode('profile');
      }
    }
  }, [user]);

  const handleAuthSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');
    try {
      if (mode === 'login') {
        await signInWithEmailAndPassword(auth, email, password);
      } else if (mode === 'signup') {
        const userCred = await createUserWithEmailAndPassword(auth, email, password);
        await sendEmailVerification(userCred.user);
        setMode('verify');
      }
    } catch (error) {
      setErrorMsg(error.message.replace('Firebase: ', ''));
    }
  };

  const handleForgotPassword = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');
    try {
      await sendPasswordResetEmail(auth, email);
      setSuccessMsg('Password reset email sent! Check your inbox.');
      setTimeout(() => setMode('login'), 3000);
    } catch (error) {
      setErrorMsg(error.message.replace('Firebase: ', ''));
    }
  };

  const handleCheckVerification = async () => {
    if (user) {
      setErrorMsg('');
      await user.reload(); 
      if (user.emailVerified) {
        window.location.reload(); 
      } else {
        setErrorMsg("Email still not verified. Please check your inbox and spam folder.");
      }
    }
  };

  const handleResendEmail = async () => {
    try {
      await sendEmailVerification(user);
      setSuccessMsg("Verification email resent!");
    } catch (error) {
      setErrorMsg(error.message.replace('Firebase: ', ''));
    }
  };

  const handleProfileSubmit = (e) => {
    e.preventDefault();
    onSave({
      name,
      email: user.email, 
      phone,
      address,
      commuteFrom,
      commuteTo,
      photoUrl: photoUrl || `https://api.dicebear.com/7.x/initials/svg?seed=${name}&backgroundColor=0d9488`
    });
  };

  if (showLegal) {
    return <LegalModal type={showLegal} onClose={() => setShowLegal(null)} lang={lang} />;
  }

  if (mode === 'landing' && !user) {
    return (
      <LandingPage
        lang={lang}
        onToggleLang={onToggleLang}
        onSignIn={() => {
          setMode('login');
          setErrorMsg('');
          setSuccessMsg('');
          window.scrollTo({ top: 0, behavior: 'instant' });
        }}
        onSignUp={() => {
          setMode('signup');
          setErrorMsg('');
          setSuccessMsg('');
          window.scrollTo({ top: 0, behavior: 'instant' });
        }}
        onOpenLegal={(legalType) => setShowLegal(legalType)}
      />
    );
  }

  return (
    <div className="min-h-screen bg-white flex flex-col justify-center px-6 py-12">
      <div className="w-full max-w-sm mx-auto">
        {(mode === 'login' || mode === 'signup') && (
          <div className="flex items-center justify-between mb-2">
            <button
              type="button"
              onClick={() => {
                setMode('landing');
                setErrorMsg('');
                setSuccessMsg('');
              }}
              className="inline-flex items-center gap-1.5 text-sm font-bold text-slate-500 hover:text-teal-600 transition-colors"
            >
              <ArrowLeft size={16} /> {isSv ? 'Tillbaka till startsidan' : 'Back to Home'}
            </button>
            {onToggleLang && (
              <button
                type="button"
                onClick={onToggleLang}
                className="px-2.5 py-1 text-xs font-extrabold uppercase tracking-wider text-slate-600 bg-slate-100 hover:bg-teal-50 hover:text-teal-700 rounded-lg transition-colors flex items-center gap-1"
              >
                <Globe size={13} /> {isSv ? 'EN' : 'SV'}
              </button>
            )}
          </div>
        )}
        
        {errorMsg && (
          <div className="bg-red-50 text-red-600 p-3 rounded-xl text-xs mb-4 border border-red-100 mt-4">
            {errorMsg}
          </div>
        )}
        {successMsg && (
          <div className="bg-emerald-50 text-emerald-600 p-3 rounded-xl text-xs mb-4 border border-emerald-100 mt-4">
            {successMsg}
          </div>
        )}

        {(mode === 'login' || mode === 'signup') && (
          <div className="animate-in fade-in slide-in-from-bottom-4 pt-4">
            <div className="w-48 h-48 flex items-center justify-center mb-2 mx-auto">
              <img src="/logo.png" alt="ByaBudet Logo" className="w-full h-full object-contain drop-shadow-sm" />
            </div>
            <p className="text-sm font-semibold text-teal-600 text-center mb-6 tracking-wide">
              {isSv ? 'Drivs av gemenskap. Bokstavligen.' : 'Driven by community. Literally.'}
            </p>
            <h1 className="text-3xl font-black text-slate-800 mb-3 tracking-tight text-center">
              {mode === 'login'
                ? (isSv ? 'Välkommen tillbaka' : 'Welcome Back')
                : (isSv ? 'Gå med i ByaBudet' : 'Join ByaBudet')}
            </h1>
            <p className="text-base text-slate-500 mb-8 leading-relaxed text-center">
              {mode === 'login' 
                ? (isSv ? 'Logga in säkert för att få kontakt med dina grannar.' : 'Log in securely to connect with your neighbors.')
                : (isSv ? 'Skapa konto för att koppla upp dig med grannar. Vi verifierar konton för en trygg gemenskap.' : 'Sign up to connect with neighbors. We require verification to keep the community safe.')}
            </p>
            
            <form onSubmit={handleAuthSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">{isSv ? 'E-post' : 'Email'}</label>
                <input required type="email" placeholder="neighbor@example.com" className="w-full p-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-teal-500 outline-none text-sm" value={email} onChange={e => setEmail(e.target.value)} />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">{isSv ? 'Lösenord' : 'Password'}</label>
                <input required type="password" placeholder="••••••••" className="w-full p-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-teal-500 outline-none text-sm" value={password} onChange={e => setPassword(e.target.value)} />
              </div>

              {mode === 'login' && (
                <div className="flex justify-end">
                  <button type="button" onClick={() => { setMode('forgot'); setErrorMsg(''); setSuccessMsg(''); }} className="text-xs text-teal-600 hover:underline font-semibold">
                    {isSv ? 'Glömt lösenordet?' : 'Forgot Password?'}
                  </button>
                </div>
              )}
              {mode === 'signup' && (
                <div className="flex items-start gap-2 mt-2">
                  <input type="checkbox" id="terms" required checked={agreedToTerms} onChange={e => setAgreedToTerms(e.target.checked)} className="mt-1" />
                  <label htmlFor="terms" className="text-xs text-slate-500 leading-tight">
                    {isSv ? (
                      <>
                        Jag är 18 år eller äldre och godkänner{' '}
                        <button type="button" onClick={() => setShowLegal('privacy')} className="text-teal-600 underline hover:text-teal-800">Integritetspolicyn</button>{' '}
                        och{' '}
                        <button type="button" onClick={() => setShowLegal('terms')} className="text-teal-600 underline hover:text-teal-800">Användarvillkoren</button>.
                      </>
                    ) : (
                      <>
                        I am 18 or older and I agree to the{' '}
                        <button type="button" onClick={() => setShowLegal('privacy')} className="text-teal-600 underline hover:text-teal-800">Privacy Policy</button>{' '}
                        and{' '}
                        <button type="button" onClick={() => setShowLegal('terms')} className="text-teal-600 underline hover:text-teal-800">Terms of Service</button>.
                      </>
                    )}
                  </label>
                </div>
              )}
              
              <button type="submit" disabled={mode === 'signup' && !agreedToTerms} className="w-full py-4 mt-2 bg-teal-600 text-white rounded-xl font-bold hover:bg-teal-700 transition-colors shadow-md shadow-teal-200/50 flex justify-center items-center gap-2 disabled:opacity-50">
                {mode === 'login' ? (isSv ? 'Logga in' : 'Sign In') : (isSv ? 'Skapa konto' : 'Sign Up')} <ArrowRight size={18} />
              </button>
            </form>

            <div className="mt-6 text-center">
              <button 
                onClick={() => { setMode(mode === 'login' ? 'signup' : 'login'); setErrorMsg(''); setSuccessMsg(''); }} 
                className="text-sm text-slate-500 font-bold hover:text-teal-600 transition-all"
              >
                {mode === 'login'
                  ? (isSv ? 'Ny här? Skapa ett konto' : 'New here? Create an account')
                  : (isSv ? 'Har du redan ett konto? Logga in' : 'Already have an account? Sign in')}
              </button>
            </div>
          </div>
        )}

        {mode === 'forgot' && (
          <div className="animate-in fade-in slide-in-from-right-8 pt-4">
            <div className="w-12 h-12 bg-slate-100 rounded-xl flex items-center justify-center mb-6 mx-auto text-slate-600">
              <Info size={24} />
            </div>
            <h1 className="text-2xl font-black text-slate-800 mb-2 text-center">Reset Password</h1>
            <p className="text-sm text-slate-500 mb-6 text-center">Enter your email and we'll send you a link to reset your password.</p>
            
            <form onSubmit={handleForgotPassword} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">Email Address</label>
                <input required type="email" placeholder="neighbor@example.com" className="w-full p-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-teal-500 outline-none text-sm" value={email} onChange={e => setEmail(e.target.value)} />
              </div>
              <button type="submit" className="w-full py-4 mt-2 bg-teal-600 text-white rounded-xl font-bold hover:bg-teal-700 transition-colors shadow-md">
                Send Reset Link
              </button>
            </form>

            <button onClick={() => setMode('login')} className="w-full mt-4 text-sm text-slate-500 font-bold hover:text-teal-600 transition-all flex justify-center items-center gap-1">
              <ArrowLeft size={16} /> Back to Login
            </button>
          </div>
        )}

        {mode === 'verify' && (
          <div className="animate-in fade-in slide-in-from-top-4 pt-4 text-center">
            <div className="w-20 h-20 bg-teal-50 rounded-full flex items-center justify-center mx-auto mb-6 text-teal-600 border border-teal-100 shadow-inner">
              <Send size={32} />
            </div>
            <h1 className="text-xl font-black text-slate-800 mb-2">Verify Your Email</h1>
            <p className="text-sm text-slate-500 mb-6 px-2">
              We sent a verification link to <span className="font-bold text-slate-700">{user?.email}</span>. Please click it to activate your account.
            </p>
            
            <div className="space-y-3">
              <button onClick={handleCheckVerification} className="w-full py-3.5 bg-teal-600 text-white rounded-xl font-bold hover:bg-teal-700 transition-colors shadow-md shadow-teal-200/50">
                I've verified my email
              </button>
              <button onClick={handleResendEmail} className="w-full py-3.5 bg-slate-100 text-slate-700 rounded-xl font-bold hover:bg-slate-200 transition-colors">
                Resend link
              </button>
            </div>

            <button onClick={() => { signOut(auth); setMode('login'); }} className="mt-6 text-sm text-slate-400 font-bold hover:text-slate-600 transition-colors flex justify-center items-center gap-1 mx-auto">
              <LogOut size={16} /> Use a different account
            </button>
          </div>
        )}

        {mode === 'profile' && (
          <div className="animate-in fade-in slide-in-from-right-8 pt-4">
            <h1 className="text-xl font-black text-slate-800 mb-1">Set up your profile</h1>
            <p className="text-xs text-slate-500 mb-6">This helps us match you with requests on your route.</p>
            
            <form onSubmit={handleProfileSubmit} className="space-y-4">
              <div className="flex justify-center mb-6">
                <div className="relative">
                  <div className="w-20 h-20 bg-slate-100 rounded-full border-2 border-dashed border-slate-300 flex items-center justify-center overflow-hidden">
                    {photoUrl ? <img src={photoUrl} alt="Preview" className="w-full h-full object-cover" /> : <User size={32} className="text-slate-400" />}
                  </div>
                  <div onClick={handleImageUpload} className="absolute bottom-0 right-0 bg-teal-600 text-white p-1.5 rounded-full border-2 border-white cursor-pointer hover:bg-teal-700">
                    <CameraIcon size={14} />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Full Name</label>
                <input required type="text" placeholder="e.g., Maria E." className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-teal-500 outline-none text-sm" value={name} onChange={e => setName(e.target.value)} />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Phone Number</label>
                <input type="tel" placeholder="e.g., 070 123 45 67" className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-teal-500 outline-none text-sm" value={phone} onChange={e => setPhone(e.target.value)} />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Home Area / Address</label>
                <input required type="text" placeholder="e.g., Boliden Centrum" className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-teal-500 outline-none text-sm" value={address} onChange={e => setAddress(e.target.value)} />
              </div>
              
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 space-y-3 mt-2">
                <p className="text-xs font-bold text-slate-600 flex items-center gap-1"><Route size={14} className="text-teal-500"/> Daily Commute (Optional)</p>
                <div className="flex gap-2 items-center">
                  <input type="text" placeholder="From (e.g., Skellefteå)" className="flex-1 p-2.5 bg-white border border-slate-200 rounded-lg text-xs outline-none" value={commuteFrom} onChange={e => setCommuteFrom(e.target.value)} />
                  <ArrowRight size={14} className="text-slate-400" />
                  <input type="text" placeholder="To (e.g., Boliden)" className="flex-1 p-2.5 bg-white border border-slate-200 rounded-lg text-xs outline-none" value={commuteTo} onChange={e => setCommuteTo(e.target.value)} />
                </div>
              </div>

              <button type="submit" disabled={!name.trim() || !address.trim()} className="w-full py-4 mt-4 bg-teal-600 text-white rounded-xl font-bold hover:bg-teal-700 transition-colors shadow-md disabled:opacity-50">
                Complete Setup
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

export default function App() {
  const [lang, setLang] = useState(() => localStorage.getItem('byabudet_lang') || 'en');
  const isSv = lang === 'sv';
  const toggleLang = () => {
    setLang(prev => {
      const next = prev === 'en' ? 'sv' : 'en';
      localStorage.setItem('byabudet_lang', next);
      return next;
    });
  };

  const [user, setUser] = useState(null);
  const [userData, setUserData] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);

  const [requests, setRequests] = useState([]);
  const [trips, setTrips] = useState([]);
  const [messages, setMessages] = useState({});
  
  const [activeTab, setActiveTab] = useState('feed');
  const [feedSection, setFeedSection] = useState('requests'); // 'requests' | 'trips'
  const [activeChatId, setActiveChatId] = useState(null);
  const [showNewRequestForm, setShowNewRequestForm] = useState(false);
  const [showNewTripForm, setShowNewTripForm] = useState(false);
  const [requestPrefill, setRequestPrefill] = useState(null);
  const [lightboxImage, setLightboxImage] = useState(null);
  const [appLegalModal, setAppLegalModal] = useState(null);
  
  const [viewMode, setViewMode] = useState('route'); 
  const [activeCategory, setActiveCategory] = useState('All');
  
  const [lastViewed, setLastViewed] = useState(JSON.parse(localStorage.getItem('byabudet_lastViewed')) || {});

  // 1. Add state to hold the active notification
  const [notification, setNotification] = useState(null);
  
  // Track the exact time the app opened so we don't notify for past history
  const appInitTime = useRef(Date.now());
  
  // Track message IDs we've already shown a notification for
  const notifiedMessageIds = useRef(new Set());
  const notificationTimeoutRef = useRef(null);

  useEffect(() => {
    localStorage.setItem('byabudet_lastViewed', JSON.stringify(lastViewed));
  }, [lastViewed]);

  // Hardware Back Button Handler for Android
  const stateRef = useRef({ lightboxImage, appLegalModal, activeChatId, showNewRequestForm, showNewTripForm, activeTab });
  useEffect(() => {
    stateRef.current = { lightboxImage, appLegalModal, activeChatId, showNewRequestForm, showNewTripForm, activeTab };
  }, [lightboxImage, appLegalModal, activeChatId, showNewRequestForm, showNewTripForm, activeTab]);

  useEffect(() => {
    let listener = CapApp.addListener('backButton', () => {
      const state = stateRef.current;
      if (state.lightboxImage) {
        setLightboxImage(null);
      } else if (state.appLegalModal) {
        setAppLegalModal(null);
      } else if (state.activeChatId) {
        setActiveChatId(null);
      } else if (state.showNewRequestForm) {
        setShowNewRequestForm(false);
        setRequestPrefill(null);
      } else if (state.showNewTripForm) {
        setShowNewTripForm(false);
      } else if (state.activeTab !== 'feed') {
        setActiveTab('feed');
      } else {
        CapApp.exitApp();
      }
    });

    return () => {
      listener.then(h => h.remove());
    };
  }, []);

  useEffect(() => {
    if (activeChatId) {
      setLastViewed(prev => ({ ...prev, [activeChatId]: Date.now() }));
    }
  }, [messages, activeChatId]);

  // 2. Watch for new messages and trigger the notification
  useEffect(() => {
    if (!messages) return;

    const allMsgs = Object.values(messages).flat();
    let latestNewMsg = null;

    allMsgs.forEach(msg => {
      // Is it a newly created message (after app loaded) AND haven't we processed it yet?
      if (msg.timestamp > appInitTime.current && !notifiedMessageIds.current.has(msg.id)) {
        notifiedMessageIds.current.add(msg.id); // Mark as processed so it never triggers again

        // Check if it's from someone else and we aren't currently viewing that specific chat
        if (msg.senderId !== user?.uid && activeChatId !== msg.requestId) {
          if (!latestNewMsg || msg.timestamp > latestNewMsg.timestamp) {
            latestNewMsg = msg;
          }
        }
      }
    });

    // Trigger the notification if we found a valid new message
    if (latestNewMsg) {
      setNotification({
        id: latestNewMsg.id,
        title: latestNewMsg.senderName,
        text: latestNewMsg.text,
        reqId: latestNewMsg.requestId
      });
    }
  }, [messages, activeChatId, user]);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      if (currentUser) {
        // As soon as a user logs in, show the spinner until their profile downloads
        setAuthLoading(true);
      } else {
        // Nobody is logged in, hide the spinner to show the login screen
        setAuthLoading(false);
      }
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (!user) return;

    const userRef = doc(db, 'artifacts', appId, 'public', 'data', 'users', user.uid);
    const unsubUser = onSnapshot(userRef, (docSnap) => {
      if (docSnap.exists()) {
        setUserData(docSnap.data());
      } else {
        setUserData(null);
      }
      setAuthLoading(false);
    }, (err) => {
      console.error("User fetch error:", err);
      setAuthLoading(false);
    });

    const requestsRef = collection(db, 'artifacts', appId, 'public', 'data', 'requests');
    const unsubRequests = onSnapshot(requestsRef, (snapshot) => {
      const reqData = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      reqData.sort((a, b) => b.createdAt - a.createdAt);
      setRequests(reqData);
    }, (err) => console.error("Requests fetch error:", err));

    const tripsRef = collection(db, 'artifacts', appId, 'public', 'data', 'trips');
    const unsubTrips = onSnapshot(tripsRef, (snapshot) => {
      const tripData = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      tripData.sort((a, b) => b.createdAt - a.createdAt);
      setTrips(tripData);
    }, (err) => console.error("Trips fetch error:", err));

    return () => {
      unsubUser();
      unsubRequests();
      unsubTrips();
    };
  }, [user]);

  // Privacy-scoped chat subscription: only listen to messages for requests where this user is requester or driver
  const myRequestIdsKey = user
    ? requests
        .filter(r => r.requesterId === user.uid || r.driverId === user.uid)
        .map(r => r.id)
        .sort()
        .join(',')
    : '';

  useEffect(() => {
    if (!user || !myRequestIdsKey) {
      setMessages({});
      return;
    }

    const myIds = myRequestIdsKey.split(',');
    const messagesRef = collection(db, 'artifacts', appId, 'public', 'data', 'messages');
    const chunkResults = {};
    const unsubscribers = [];

    for (let i = 0; i < myIds.length; i += 30) {
      const chunkIdx = i;
      const chunk = myIds.slice(i, i + 30);
      const q = query(messagesRef, where('requestId', 'in', chunk));
      const unsub = onSnapshot(q, (snapshot) => {
        chunkResults[chunkIdx] = snapshot.docs.map(d => ({ id: d.id, ...d.data() }));
        const msgsByReq = {};
        Object.values(chunkResults).flat().forEach(data => {
          if (!msgsByReq[data.requestId]) msgsByReq[data.requestId] = [];
          msgsByReq[data.requestId].push(data);
        });
        Object.keys(msgsByReq).forEach(reqId => {
          msgsByReq[reqId].sort((a, b) => a.timestamp - b.timestamp);
        });
        setMessages(msgsByReq);
      }, (err) => console.error("Messages fetch error:", err));
      unsubscribers.push(unsub);
    }

    return () => {
      unsubscribers.forEach(unsub => unsub());
    };
  }, [user, myRequestIdsKey]);

  const handleSaveProfile = async (profileData) => {
    if (!user) return;
    await setDoc(doc(db, 'artifacts', appId, 'public', 'data', 'users', user.uid), {
      ...profileData,
      uid: user.uid,
      joinedAt: userData?.joinedAt || Date.now()
    }, { merge: true });
    
    if (activeTab === 'profile') {
      setActiveTab('feed');
    }
  };

  const handleAddRequest = async (requestData) => {
    if (!user || !userData) return;
    const requestsRef = collection(db, 'artifacts', appId, 'public', 'data', 'requests');
    await addDoc(requestsRef, {
      ...requestData,
      status: "pending",
      requesterId: user.uid,
      requesterName: userData.name,
      requesterPhoto: userData.photoUrl,
      driverId: null,
      driverName: null,
      driverPhoto: null,
      createdAt: Date.now()
    });
    setShowNewRequestForm(false);
    setRequestPrefill(null);
    setActiveTab('my_requests');
  };

  const handleAddTrip = async (tripData) => {
    if (!user || !userData) return;
    const tripsRef = collection(db, 'artifacts', appId, 'public', 'data', 'trips');
    await addDoc(tripsRef, {
      ...tripData,
      driverId: user.uid,
      driverName: userData.name,
      driverPhoto: userData.photoUrl || '',
      createdAt: Date.now()
    });
    setShowNewTripForm(false);
    setFeedSection('trips');
    setActiveTab('feed');
  };

  const handleDeleteTrip = async (tripId) => {
    if (!user) return;
    await deleteDoc(doc(db, 'artifacts', appId, 'public', 'data', 'trips', tripId));
  };

  const handleRequestOnTrip = (trip) => {
    setRequestPrefill({
      pickupArea: trip.fromArea,
      dropoffArea: trip.toArea,
      note: isSv
        ? `Förfrågan för ${trip.driverName}s körning (${trip.departureWhen}): `
        : `For ${trip.driverName}'s drive (${trip.departureWhen}): `
    });
    setShowNewTripForm(false);
    setShowNewRequestForm(true);
  };

  const handleCancelRequest = async (req) => {
    if (!user) return;
    const reqRef = doc(db, 'artifacts', appId, 'public', 'data', 'requests', req.id);
    if (req.status === 'pending') {
      await deleteDoc(reqRef);
    } else {
      await updateDoc(reqRef, {
        status: 'cancelled',
        cancelledAt: Date.now()
      });
    }
    if (activeChatId === req.id) setActiveChatId(null);
  };

  const handleUnassignRequest = async (reqId) => {
    if (!user) return;
    const reqRef = doc(db, 'artifacts', appId, 'public', 'data', 'requests', reqId);
    await updateDoc(reqRef, {
      status: 'pending',
      driverId: null,
      driverName: null,
      driverPhoto: null,
      acceptedAt: null
    });
    if (activeChatId === reqId) setActiveChatId(null);
  };

  const handleThankHelper = async (reqId) => {
    if (!user) return;
    const reqRef = doc(db, 'artifacts', appId, 'public', 'data', 'requests', reqId);
    await updateDoc(reqRef, {
      thanked: true,
      confirmedByRequester: true,
      thankedAt: Date.now()
    });
  };

  const handleAcceptRequest = async (reqId) => {
    if (!user || !userData) return;
    const reqRef = doc(db, 'artifacts', appId, 'public', 'data', 'requests', reqId);
    await updateDoc(reqRef, {
      status: "accepted",
      driverId: user.uid,
      driverName: userData.name,
      driverPhoto: userData.photoUrl || '',
      acceptedAt: Date.now()
    });
    setActiveTab('my_tasks');
  };

  const handleMarkDelivered = async (reqId) => {
    if (!user) return;
    const reqRef = doc(db, 'artifacts', appId, 'public', 'data', 'requests', reqId);
    await updateDoc(reqRef, {
      status: "delivered",
      deliveredAt: Date.now()
    });
    setActiveChatId(null);
  };

  const openChat = (reqId) => {
    setActiveChatId(reqId);
    setLastViewed(prev => ({ ...prev, [reqId]: Date.now() }));
  };

  const handleSendMessage = async (reqId, text, imageUrl = null) => {
    if (!user || (!text.trim() && !imageUrl) || !userData) return;
    const targetReq = requests.find(r => r.id === reqId);
    const participants = Array.from(
      new Set([user.uid, targetReq?.requesterId, targetReq?.driverId].filter(Boolean))
    );
    const messagesRef = collection(db, 'artifacts', appId, 'public', 'data', 'messages');
    await addDoc(messagesRef, {
      requestId: reqId,
      senderId: user.uid,
      senderName: userData.name,
      participants,
      text: text.trim(),
      ...(imageUrl ? { imageUrl } : {}),
      timestamp: Date.now()
    });
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
      setUserData(null);
      window.location.reload();
    } catch (error) {
      console.error("Error signing out:", error);
    }
  };

  const handleExportData = () => {
    if (!user) return;
    const exportPayload = {
      exportedAt: new Date().toISOString(),
      profile: userData,
      myRequests: requests.filter(r => r.requesterId === user.uid),
      myDeliveries: requests.filter(r => r.driverId === user.uid),
      myMessages: Object.values(messages).flat().filter(m => m.senderId === user.uid)
    };
    const blob = new Blob([JSON.stringify(exportPayload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `byabudet-my-data-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleDeleteAccount = async () => {
    if (!user) return;
    try {
      // 1. Delete requests created by this user
      const reqsRef = collection(db, 'artifacts', appId, 'public', 'data', 'requests');
      const myReqSnap = await getDocs(query(reqsRef, where('requesterId', '==', user.uid)));
      await Promise.all(myReqSnap.docs.map(d => deleteDoc(d.ref)));

      // 2. Scrub / release tasks where this user was driver
      const driverReqSnap = await getDocs(query(reqsRef, where('driverId', '==', user.uid)));
      await Promise.all(driverReqSnap.docs.map(d => {
        const data = d.data();
        if (data.status === 'accepted') {
          return updateDoc(d.ref, { status: 'pending', driverId: null, driverName: null, driverPhoto: null, acceptedAt: null });
        }
        return updateDoc(d.ref, { driverId: null, driverName: 'Former Neighbor', driverPhoto: null });
      }));

      // 3. Delete any commuter trips posted by this user
      const tripsRef = collection(db, 'artifacts', appId, 'public', 'data', 'trips');
      const myTripsSnap = await getDocs(query(tripsRef, where('driverId', '==', user.uid)));
      await Promise.all(myTripsSnap.docs.map(d => deleteDoc(d.ref)));

      // 4. Delete messages sent by this user
      const msgsRef = collection(db, 'artifacts', appId, 'public', 'data', 'messages');
      const myMsgsSnap = await getDocs(query(msgsRef, where('senderId', '==', user.uid)));
      await Promise.all(myMsgsSnap.docs.map(d => deleteDoc(d.ref)));

      // 5. Delete profile & Firebase Auth account
      const userRef = doc(db, 'artifacts', appId, 'public', 'data', 'users', user.uid);
      await deleteDoc(userRef);
      localStorage.removeItem('byabudet_lastViewed');
      await deleteUser(user);
      setUserData(null);
      setUser(null);
      window.location.reload();
    } catch (err) {
      console.error("Error deleting account:", err);
      alert("Failed to delete account. For security, Firebase requires a recent sign-in — please log out, log back in, and try again.");
    }
  };

  const handleReportRequest = async (reqId) => {
    if (!user) return;
    const reqRef = doc(db, 'artifacts', appId, 'public', 'data', 'requests', reqId);
    await updateDoc(reqRef, {
      reported: true,
      reportedBy: user.uid,
      reportedAt: Date.now()
    });
  };

  if (authLoading) {
    return (
      <div className="min-h-screen bg-slate-100 flex items-center justify-center">
        <div className="flex flex-col items-center gap-3 text-teal-600">
          <Loader2 className="animate-spin" size={32} />
          <p className="font-medium">Connecting to community...</p>
        </div>
      </div>
    );
  }

  if (!user || !user.emailVerified || !userData) {
    return <AuthAndProfileFlow onSave={handleSaveProfile} user={user} lang={lang} onToggleLang={toggleLang} />;
  }

  const helperCounts = {};
  requests.forEach(r => {
    if (r.status === 'delivered' && r.driverId) {
      helperCounts[r.driverId] = (helperCounts[r.driverId] || 0) + 1;
    }
  });

  const isTripOnRoute = (trip) => {
    if (!userData) return true;
    const getKeywords = (str) => (str || '').toLowerCase().split(/[\s,]+/).filter(w => w.length > 2);
    const userHubs = [
      ...getKeywords(userData.address),
      ...getKeywords(userData.commuteFrom),
      ...getKeywords(userData.commuteTo)
    ];
    if (userHubs.length === 0) return true;
    const tripText = `${trip.fromArea || ''} ${trip.toArea || ''}`.toLowerCase();
    return userHubs.some(word => tripText.includes(word));
  };

  const isRequestOnRoute = (req) => {
    if (!userData) return true;
    const getKeywords = (str) => (str || '').toLowerCase().split(/[\s,]+/).filter(w => w.length > 2);
    
    const userHubs = [
      ...getKeywords(userData.address),
      ...getKeywords(userData.commuteFrom),
      ...getKeywords(userData.commuteTo)
    ];

    const reqPickup = (req.pickup || '').toLowerCase();
    const reqDropoff = (req.dropoff || '').toLowerCase();

    const pickupOnRoute = userHubs.some(word => reqPickup.includes(word));
    const dropoffOnRoute = userHubs.some(word => reqDropoff.includes(word));

    const hasCommute = getKeywords(userData.commuteFrom).length > 0 || getKeywords(userData.commuteTo).length > 0;
    
    if (hasCommute) {
      return pickupOnRoute && dropoffOnRoute;
    } 
    return pickupOnRoute || dropoffOnRoute;
  };

  const pendingCommunityFeed = requests.filter(r => r.status === 'pending' && r.requesterId !== user?.uid && !r.reported);
  const myRequestsList = requests.filter(r => r.requesterId === user?.uid);
  const myDeliveriesList = requests.filter(r => r.driverId === user?.uid);
  const activeTripsList = viewMode === 'route' ? trips.filter(isTripOnRoute) : trips;

  const hasUnreadMsg = (reqId) => {
    const chatMsgs = messages[reqId] || [];
    const lastMsg = chatMsgs[chatMsgs.length - 1];
    if (!lastMsg || lastMsg.senderId === user?.uid) return false;
    if (activeChatId === reqId) return false;
    const viewedTime = lastViewed[reqId] || 0;
    return lastMsg.timestamp > viewedTime;
  };

  let activeList = [];
  if (activeTab === 'feed') {
    let baseList = viewMode === 'route' ? pendingCommunityFeed.filter(isRequestOnRoute) : pendingCommunityFeed;
    activeList = activeCategory === 'All' ? baseList : baseList.filter(r => r.category === activeCategory);
  } else if (activeTab === 'my_requests') {
    activeList = myRequestsList;
  } else if (activeTab === 'my_tasks') {
    activeList = myDeliveriesList;
  } else if (activeTab === 'messages') {
    activeList = [...myRequestsList, ...myDeliveriesList].sort((a, b) => {
      const aTime = messages[a.id]?.[messages[a.id].length - 1]?.timestamp || 0;
      const bTime = messages[b.id]?.[messages[b.id].length - 1]?.timestamp || 0;
      return bTime - aTime;
    });
  }

  const totalHelpedCount = requests.filter(r => r.status === 'delivered').length;
  const hasAnyUnread = [...myRequestsList, ...myDeliveriesList].some(r => hasUnreadMsg(r.id));

  const desktopSectionTitle =
    activeTab === 'feed'
      ? feedSection === 'trips'
        ? (isSv ? 'Grannar som kör snart' : 'Neighbors Driving Soon')
        : (isSv ? 'Grannar som behöver hjälp' : 'Favors Needed Nearby')
      : activeTab === 'my_requests'
      ? (isSv ? 'Mina önskemål' : 'My Requests')
      : activeTab === 'my_tasks'
      ? (isSv ? 'Mina leveranser' : 'My Deliveries')
      : (isSv ? 'Meddelanden' : 'Messages');

  const navigateTab = (tab) => {
    setActiveTab(tab);
    setShowNewRequestForm(false);
    setShowNewTripForm(false);
    setRequestPrefill(null);
    setActiveChatId(null);
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 flex flex-col">
      {/* Notification Toast UI */}
      {notification && (
        <button 
          key={notification.id}
          onClick={() => { openChat(notification.reqId); setNotification(null); }}
          className="fixed top-20 left-1/2 -translate-x-1/2 bg-teal-600 text-white px-5 py-2.5 rounded-full shadow-lg z-50 animate-in slide-in-from-top-4 fade-in duration-300 flex items-center gap-2 cursor-pointer border border-teal-500 hover:bg-teal-700 transition-colors whitespace-nowrap"
        >
          <Bell size={16} className="animate-pulse" />
          <span className="text-sm font-bold">
            {isSv ? 'Meddelande från' : 'Message from'} {notification.title}
          </span>
        </button>
      )}

      {/* Full-Width Sticky Header (Landing Page style on desktop, compact app header on phone) */}
      <header className="bg-white/95 backdrop-blur-md border-b border-slate-200 sticky top-0 z-40 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex justify-between items-center gap-4">
          <button
            type="button"
            onClick={() => navigateTab('feed')}
            className="flex items-center gap-3 text-left group"
          >
            <div className="w-10 h-10 sm:w-11 sm:h-11 flex items-center justify-center flex-shrink-0">
              <img src="/logo.png" alt="ByaBudet Logo" className="w-full h-full object-contain drop-shadow-sm" />
            </div>
            <div>
              <h1 className="text-lg sm:text-xl font-black text-slate-800 tracking-tight leading-none group-hover:text-teal-700 transition-colors">
                ByaBudet
              </h1>
              <p className="text-[10px] text-teal-600 font-bold uppercase tracking-wider mt-1">
                {isSv ? 'Granne till granne' : 'Neighbor to Neighbor'}
              </p>
            </div>
          </button>

          {/* Desktop Inline Navigation */}
          <nav className="hidden lg:flex items-center gap-1 bg-slate-100/80 p-1 rounded-2xl border border-slate-200/60">
            <button
              type="button"
              onClick={() => navigateTab('feed')}
              className={`px-4 py-2 rounded-xl text-sm font-bold transition-all ${
                activeTab === 'feed' && !activeChatId
                  ? 'bg-white text-teal-700 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {isSv ? 'Översikt' : 'Dashboard'}
            </button>
            <button
              type="button"
              onClick={() => navigateTab('my_requests')}
              className={`px-4 py-2 rounded-xl text-sm font-bold transition-all ${
                activeTab === 'my_requests' && !activeChatId
                  ? 'bg-white text-teal-700 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {isSv ? 'Mina önskemål' : 'My Requests'}
            </button>
            <button
              type="button"
              onClick={() => navigateTab('my_tasks')}
              className={`px-4 py-2 rounded-xl text-sm font-bold transition-all ${
                activeTab === 'my_tasks' && !activeChatId
                  ? 'bg-white text-teal-700 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {isSv ? 'Leveranser' : 'Deliveries'}
            </button>
            <button
              type="button"
              onClick={() => navigateTab('messages')}
              className={`relative px-4 py-2 rounded-xl text-sm font-bold transition-all ${
                (activeTab === 'messages' || activeChatId)
                  ? 'bg-white text-teal-700 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {isSv ? 'Meddelanden' : 'Messages'}
              {hasAnyUnread && (
                <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-red-500"></span>
              )}
            </button>
          </nav>

          {/* Right Controls */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={toggleLang}
              className="px-2.5 py-1.5 rounded-xl bg-slate-100 hover:bg-teal-50 text-slate-600 hover:text-teal-700 text-xs font-extrabold uppercase tracking-wider flex items-center gap-1 transition-colors"
              title={isSv ? 'Switch to English' : 'Byt till Svenska'}
            >
              <Globe size={13} /> {isSv ? 'EN' : 'SV'}
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-xl transition-colors"
              title={isSv ? 'Logga ut' : 'Log Out'}
            >
              <LogOut size={18} />
            </button>
            <button
              type="button"
              onClick={() => navigateTab('profile')}
              className={`flex items-center gap-2 p-1 md:pr-3 rounded-full border transition-all cursor-pointer ${
                activeTab === 'profile'
                  ? 'border-teal-500 bg-teal-50 ring-2 ring-teal-200'
                  : 'border-slate-200 bg-slate-50 hover:border-teal-300'
              }`}
            >
              <div className="h-8 w-8 bg-slate-100 rounded-full overflow-hidden flex items-center justify-center flex-shrink-0">
                {userData?.photoUrl ? (
                  <img src={userData.photoUrl} alt="Profile" className="w-full h-full object-cover" />
                ) : (
                  <User size={16} className="text-slate-400" />
                )}
              </div>
              <span className="hidden md:inline text-xs font-bold text-slate-700 max-w-[110px] truncate">
                {userData?.name?.split(' ')[0] || (isSv ? 'Profil' : 'Profile')}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile-Only Tab Bar (keeps exact phone app experience on small screens) */}
      {!activeChatId && activeTab !== 'profile' && (
        <div className="lg:hidden bg-white px-4 pt-3.5 border-b border-slate-200 shadow-sm z-30 overflow-x-auto hide-scrollbar">
          <div className="flex gap-5 min-w-max">
            <button onClick={() => navigateTab('feed')} className={`pb-3 text-sm font-bold border-b-2 transition-colors ${activeTab === 'feed' ? 'border-teal-600 text-teal-700' : 'border-transparent text-slate-500 hover:text-slate-800'}`}>
              {isSv ? 'Översikt' : 'Dashboard'}
            </button>
            <button onClick={() => navigateTab('my_requests')} className={`pb-3 text-sm font-bold border-b-2 transition-colors ${activeTab === 'my_requests' ? 'border-teal-600 text-teal-700' : 'border-transparent text-slate-500 hover:text-slate-800'}`}>
              {isSv ? 'Mina önskemål' : 'My Requests'}
            </button>
            <button onClick={() => navigateTab('my_tasks')} className={`pb-3 text-sm font-bold border-b-2 transition-colors ${activeTab === 'my_tasks' ? 'border-teal-600 text-teal-700' : 'border-transparent text-slate-500 hover:text-slate-800'}`}>
              {isSv ? 'Leveranser' : 'Deliveries'}
            </button>
            <button onClick={() => navigateTab('messages')} className={`relative pb-3 text-sm font-bold border-b-2 transition-colors ${activeTab === 'messages' ? 'border-teal-600 text-teal-700' : 'border-transparent text-slate-500 hover:text-slate-800'}`}>
              {isSv ? 'Meddelanden' : 'Messages'}
              {hasAnyUnread && <span className="absolute top-0 -right-2 h-2 w-2 rounded-full bg-red-500"></span>}
            </button>
          </div>
        </div>
      )}

      {/* Mobile-Only Feed Filter Controls */}
      {!activeChatId && activeTab === 'feed' && !showNewRequestForm && !showNewTripForm && (
        <div className="lg:hidden bg-white px-4 py-3 border-b border-slate-200 z-20 space-y-3">
          <div className="flex bg-slate-100 p-1 rounded-xl">
            <button
              onClick={() => setFeedSection('requests')}
              className={`flex-1 flex items-center justify-center gap-1.5 py-2 text-xs font-bold rounded-lg transition-all ${feedSection === 'requests' ? 'bg-white text-teal-700 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
            >
              <HeartHandshake size={14} /> {isSv ? 'Behöver hjälp' : 'Favors Needed'}
            </button>
            <button
              onClick={() => setFeedSection('trips')}
              className={`flex-1 flex items-center justify-center gap-1.5 py-2 text-xs font-bold rounded-lg transition-all ${feedSection === 'trips' ? 'bg-white text-emerald-700 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
            >
              <Car size={14} /> {isSv ? 'Grannar som kör' : 'Neighbors Driving'}
              {activeTripsList.length > 0 && (
                <span className="ml-0.5 px-1.5 py-0.5 bg-emerald-100 text-emerald-700 rounded-full text-[10px]">
                  {activeTripsList.length}
                </span>
              )}
            </button>
          </div>

          <div className="flex bg-slate-100 p-1 rounded-xl">
            <button 
              onClick={() => setViewMode('route')}
              className={`flex-1 flex items-center justify-center gap-2 py-2 text-xs font-bold rounded-lg transition-all ${viewMode === 'route' ? 'bg-white text-teal-700 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
            >
              <Route size={14} /> {isSv ? 'Min rutt' : 'My Route'}
            </button>
            <button 
              onClick={() => setViewMode('all')}
              className={`flex-1 flex items-center justify-center gap-2 py-2 text-xs font-bold rounded-lg transition-all ${viewMode === 'all' ? 'bg-white text-teal-700 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
            >
              <MapPin size={14} /> {isSv ? 'Hela regionen' : 'All Region'}
            </button>
          </div>

          {feedSection === 'requests' && (
            <div className="flex overflow-x-auto gap-2 pb-1 scrollbar-hide -mx-4 px-4 snap-x">
              {CATEGORIES.map(cat => {
                const Icon = cat.icon;
                const isActive = activeCategory === cat.id;
                return (
                  <button 
                    key={cat.id}
                    onClick={() => setActiveCategory(cat.id)}
                    className={`flex items-center gap-2 px-3 py-2 rounded-full border whitespace-nowrap text-xs font-semibold transition-colors snap-start ${
                      isActive ? 'bg-teal-600 text-white border-teal-600' : 'bg-white text-slate-600 border-slate-200 hover:border-teal-300'
                    }`}
                  >
                    <Icon size={14} className={isActive ? 'text-teal-200' : 'text-slate-400'} />
                    {cat.label}
                  </button>
                )
              })}
            </div>
          )}
        </div>
      )}

      {/* Main Content Container (Edge-to-edge on phone, full-screen 2-column web app on desktop) */}
      <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 lg:py-8">
        {activeTab === 'profile' ? (
          <div className="max-w-2xl mx-auto">
            <ProfileView
              userData={userData}
              myHelpCount={helperCounts[user?.uid] || 0}
              onSave={handleSaveProfile}
              onCancel={() => setActiveTab('feed')}
              onDeleteAccount={handleDeleteAccount}
              onExportData={handleExportData}
              onOpenLegal={(type) => setAppLegalModal(type)}
              lang={lang}
            />
          </div>
        ) : activeChatId ? (
          <ChatView 
            req={requests.find(r => r.id === activeChatId)}
            chatMessages={messages[activeChatId] || []}
            user={user}
            onBack={() => setActiveChatId(null)}
            onSend={handleSendMessage}
            onPhotoClick={setLightboxImage}
            lang={lang}
          />
        ) : (
          <div className="lg:flex lg:items-start lg:gap-8">
            {/* Desktop Left Sidebar */}
            <aside className="hidden lg:block lg:w-80 flex-shrink-0 sticky top-24 space-y-5">
              {/* Quick Actions Card */}
              <div className="bg-white rounded-3xl p-5 border border-slate-200/80 shadow-sm space-y-3">
                <p className="text-xs font-extrabold text-slate-400 uppercase tracking-wider">
                  {isSv ? 'Snabbval' : 'Quick Actions'}
                </p>
                <button
                  type="button"
                  onClick={() => { setRequestPrefill(null); setShowNewTripForm(false); setShowNewRequestForm(true); }}
                  className="w-full flex items-center justify-center gap-2 bg-teal-600 text-white px-4 py-3.5 rounded-2xl text-sm font-bold hover:bg-teal-700 transition-all shadow-sm shadow-teal-600/20"
                >
                  <PlusCircle size={18} /> {isSv ? 'Be om hjälp' : 'Make a Request'}
                </button>
                <button
                  type="button"
                  onClick={() => { setShowNewRequestForm(false); setShowNewTripForm(true); }}
                  className="w-full flex items-center justify-center gap-2 bg-emerald-600 text-white px-4 py-3.5 rounded-2xl text-sm font-bold hover:bg-emerald-700 transition-all shadow-sm shadow-emerald-600/20"
                >
                  <Car size={18} /> {isSv ? 'Jag kör snart' : "I'm Driving Soon"}
                </button>
              </div>

              {/* Feed Filters Card (shown on Dashboard) */}
              {activeTab === 'feed' && (
                <div className="bg-white rounded-3xl p-5 border border-slate-200/80 shadow-sm space-y-4">
                  <div>
                    <p className="text-xs font-extrabold text-slate-400 uppercase tracking-wider mb-2">
                      {isSv ? 'Visa flöde' : 'Feed View'}
                    </p>
                    <div className="flex bg-slate-100 p-1 rounded-xl">
                      <button
                        type="button"
                        onClick={() => { setFeedSection('requests'); setShowNewRequestForm(false); setShowNewTripForm(false); }}
                        className={`flex-1 flex items-center justify-center gap-1.5 py-2 text-xs font-bold rounded-lg transition-all ${feedSection === 'requests' ? 'bg-white text-teal-700 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                      >
                        <HeartHandshake size={14} /> {isSv ? 'Önskemål' : 'Favors'}
                      </button>
                      <button
                        type="button"
                        onClick={() => { setFeedSection('trips'); setShowNewRequestForm(false); setShowNewTripForm(false); }}
                        className={`flex-1 flex items-center justify-center gap-1.5 py-2 text-xs font-bold rounded-lg transition-all ${feedSection === 'trips' ? 'bg-white text-emerald-700 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                      >
                        <Car size={14} /> {isSv ? 'Körningar' : 'Drives'}
                        {activeTripsList.length > 0 && (
                          <span className="px-1.5 py-0.2 bg-emerald-100 text-emerald-700 rounded-full text-[10px]">
                            {activeTripsList.length}
                          </span>
                        )}
                      </button>
                    </div>
                  </div>

                  <div>
                    <p className="text-xs font-extrabold text-slate-400 uppercase tracking-wider mb-2">
                      {isSv ? 'Område' : 'Area Scope'}
                    </p>
                    <div className="flex bg-slate-100 p-1 rounded-xl">
                      <button
                        type="button"
                        onClick={() => setViewMode('route')}
                        className={`flex-1 flex items-center justify-center gap-1.5 py-2 text-xs font-bold rounded-lg transition-all ${viewMode === 'route' ? 'bg-white text-teal-700 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                      >
                        <Route size={14} /> {isSv ? 'Min rutt' : 'My Route'}
                      </button>
                      <button
                        type="button"
                        onClick={() => setViewMode('all')}
                        className={`flex-1 flex items-center justify-center gap-1.5 py-2 text-xs font-bold rounded-lg transition-all ${viewMode === 'all' ? 'bg-white text-teal-700 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                      >
                        <MapPin size={14} /> {isSv ? 'Alla' : 'All Region'}
                      </button>
                    </div>
                  </div>

                  {feedSection === 'requests' && (
                    <div>
                      <p className="text-xs font-extrabold text-slate-400 uppercase tracking-wider mb-2">
                        {isSv ? 'Kategorier' : 'Categories'}
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {CATEGORIES.map(cat => {
                          const Icon = cat.icon;
                          const isActive = activeCategory === cat.id;
                          return (
                            <button
                              key={cat.id}
                              type="button"
                              onClick={() => setActiveCategory(cat.id)}
                              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-semibold transition-colors ${
                                isActive ? 'bg-teal-600 text-white border-teal-600' : 'bg-slate-50 text-slate-600 border-slate-200 hover:border-teal-300'
                              }`}
                            >
                              <Icon size={13} className={isActive ? 'text-teal-200' : 'text-slate-400'} />
                              {cat.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Commute & Community Impact Card */}
              <div className="bg-gradient-to-br from-teal-50 to-emerald-50/70 rounded-3xl p-5 border border-teal-100 space-y-4">
                <div className="flex items-center gap-3">
                  <div className="bg-teal-100 text-teal-700 p-2.5 rounded-2xl">
                    <HeartHandshake size={20} />
                  </div>
                  <div>
                    <p className="text-[11px] font-extrabold text-teal-600 uppercase tracking-wider">
                      {isSv ? 'Gemenskapens kraft' : 'Community Impact'}
                    </p>
                    <p className="text-sm font-bold text-slate-800">
                      <span className="text-teal-700 text-base">{totalHelpedCount}</span>{' '}
                      {isSv ? 'grannar hjälpta hittills!' : 'neighbors helped so far!'}
                    </p>
                  </div>
                </div>

                <div className="border-t border-teal-200/60 pt-3 text-xs text-slate-600 space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-slate-500 flex items-center gap-1">
                      <Route size={13} className="text-teal-600" /> {isSv ? 'Din pendling' : 'Your Route'}
                    </span>
                    <button
                      type="button"
                      onClick={() => navigateTab('profile')}
                      className="text-teal-700 font-bold hover:underline"
                    >
                      {isSv ? 'Ändra' : 'Edit'}
                    </button>
                  </div>
                  <p className="font-bold text-slate-700">
                    {userData?.commuteFrom && userData?.commuteTo
                      ? `${userData.commuteFrom} → ${userData.commuteTo}`
                      : userData?.address || (isSv ? 'Ej angiven än' : 'Not set yet')}
                  </p>
                  {(helperCounts[user?.uid] || 0) > 0 && (
                    <div className="pt-1">
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-1 rounded-full bg-white text-teal-700 border border-teal-200">
                        <Award size={12} />{' '}
                        {isSv
                          ? `Du har hjälpt ${helperCounts[user.uid]} grannar`
                          : `You've helped ${helperCounts[user.uid]} neighbors`}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </aside>

            {/* Right Main Feed Column */}
            <div className="flex-1 min-w-0 space-y-4">
              {/* Desktop Section Header */}
              {!showNewRequestForm && !showNewTripForm && (
                <div className="hidden lg:flex items-center justify-between mb-2">
                  <div>
                    <h2 className="text-2xl font-black text-slate-800 tracking-tight">
                      {desktopSectionTitle}
                    </h2>
                    <p className="text-sm text-slate-500 mt-0.5">
                      {activeTab === 'feed'
                        ? viewMode === 'route'
                          ? (isSv ? 'Matchat mot ditt hemområde och din pendling' : 'Matched to your home area & daily commute')
                          : (isSv ? 'Visar alla aktiva inlägg i regionen' : 'Showing all active posts across the region')
                        : activeTab === 'messages'
                        ? (isSv ? 'Privata chattar med matchade grannar' : 'Private chats with matched neighbors')
                        : (isSv ? 'Håll koll på dina aktiva och slutförda grannhjälper' : 'Track your active and completed favors')}
                    </p>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-white border border-slate-200 text-xs font-bold text-slate-600 shadow-sm">
                    {activeTab === 'feed' && feedSection === 'trips'
                      ? activeTripsList.length
                      : activeList.length}{' '}
                    {isSv ? 'st' : 'items'}
                  </span>
                </div>
              )}

              {/* Mobile-Only Action Buttons */}
              {activeTab === 'feed' && !showNewRequestForm && !showNewTripForm && (
                <div className="lg:hidden flex gap-2 mb-2">
                  <button onClick={() => { setRequestPrefill(null); setShowNewRequestForm(true); }} className="flex-1 flex items-center justify-center gap-1.5 bg-teal-600 text-white px-3 py-3.5 rounded-2xl text-xs sm:text-sm font-bold hover:bg-teal-700 transition-all shadow-sm">
                    <PlusCircle size={17} /> {isSv ? 'Be om hjälp' : 'Make Request'}
                  </button>
                  <button onClick={() => setShowNewTripForm(true)} className="flex-1 flex items-center justify-center gap-1.5 bg-emerald-600 text-white px-3 py-3.5 rounded-2xl text-xs sm:text-sm font-bold hover:bg-emerald-700 transition-all shadow-sm">
                    <Car size={17} /> {isSv ? 'Jag kör snart' : "I'm Driving"}
                  </button>
                </div>
              )}
              {activeTab === 'my_requests' && !showNewRequestForm && !showNewTripForm && (
                <button onClick={() => { setRequestPrefill(null); setShowNewRequestForm(true); }} className="lg:hidden w-full flex items-center justify-center gap-2 bg-teal-600 text-white px-4 py-3.5 rounded-2xl text-sm font-bold hover:bg-teal-700 transition-all shadow-sm mb-2">
                  <PlusCircle size={18} /> {isSv ? 'Ny förfrågan' : 'New Request'}
                </button>
              )}

              {showNewRequestForm && (
                <div className="max-w-2xl">
                  <RequestForm
                    onSubmit={handleAddRequest}
                    onCancel={() => { setShowNewRequestForm(false); setRequestPrefill(null); }}
                    userHome={userData?.address}
                    prefill={requestPrefill}
                    lang={lang}
                  />
                </div>
              )}

              {showNewTripForm && (
                <div className="max-w-2xl">
                  <TripForm
                    onSubmit={handleAddTrip}
                    onCancel={() => setShowNewTripForm(false)}
                    defaultFrom={userData?.commuteFrom || ''}
                    defaultTo={userData?.commuteTo || ''}
                    lang={lang}
                  />
                </div>
              )}

              {activeTab === 'feed' && feedSection === 'trips' && !showNewRequestForm && !showNewTripForm ? (
                activeTripsList.length === 0 ? (
                  <div className="text-center p-10 bg-white rounded-3xl border border-dashed border-slate-300 text-slate-500 mt-2">
                    <div className="bg-emerald-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3">
                      <Car size={24} className="text-emerald-400" />
                    </div>
                    <p className="font-bold text-slate-700 mb-1">
                      {isSv ? 'Inga planerade resor just nu.' : 'No upcoming drives posted yet.'}
                    </p>
                    <p className="text-sm max-w-md mx-auto">
                      {isSv
                        ? 'Ska du köra in till stan? Tryck på ”Jag kör snart” så kan grannar be om hjälp!'
                        : 'Heading into town soon? Tap "I\'m Driving" so neighbors can ask for a favor!'}
                    </p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {activeTripsList.map(trip => (
                      <TripCard
                        key={trip.id}
                        trip={trip}
                        user={user}
                        helperCount={helperCounts[trip.driverId] || 0}
                        onRequestOnTrip={handleRequestOnTrip}
                        onDeleteTrip={handleDeleteTrip}
                        onPhotoClick={setLightboxImage}
                        lang={lang}
                      />
                    ))}
                  </div>
                )
              ) : (
                <>
                  {!showNewRequestForm && !showNewTripForm && activeList.length === 0 && (
                    <div className="text-center p-10 bg-white rounded-3xl border border-dashed border-slate-300 text-slate-500 mt-2">
                      <div className="bg-slate-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3">
                        {activeTab === 'feed' ? <Route size={24} className="text-teal-300" /> : 
                         activeTab === 'my_requests' ? <Package size={24} className="text-teal-300" /> : 
                         activeTab === 'messages' ? <MessageCircle size={24} className="text-teal-300" /> :
                         <Car size={24} className="text-teal-300" />}
                      </div>
                      <p className="font-bold text-slate-700 mb-1">
                        {activeTab === 'feed' && viewMode === 'route' ? (isSv ? 'Inget längs din rutt.' : 'Nothing on your route.') : 
                         activeTab === 'feed' && viewMode === 'all' ? (isSv ? 'Inga aktiva önskemål i denna kategori.' : 'No active requests in this category.') :
                         activeTab === 'my_requests' ? (isSv ? 'Inga aktiva förfrågningar.' : 'No active requests.') : 
                         activeTab === 'messages' ? (isSv ? 'Inga meddelanden än.' : 'No messages yet.') :
                         (isSv ? 'Du har inte accepterat några uppdrag än.' : "You haven't accepted any tasks.")}
                      </p>
                      <p className="text-sm">
                        {activeTab === 'feed' && viewMode === 'route' ? (isSv ? 'Prova att kolla ”Hela regionen” eller ändra filter.' : 'Try checking "All Region" or change filters.') : ''}
                      </p>
                    </div>
                  )}

                  {!showNewRequestForm && !showNewTripForm && activeList.length > 0 && (
                    activeTab === 'messages' ? (
                      <div className="max-w-3xl space-y-3">
                        {activeList.map(req => (
                          <MessageThreadCard 
                            key={req.id}
                            req={req}
                            user={user}
                            lastMsg={messages[req.id]?.[messages[req.id].length - 1]}
                            hasUnread={hasUnreadMsg(req.id)}
                            onClick={openChat}
                            onPhotoClick={setLightboxImage}
                          />
                        ))}
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {activeList.map(req => (
                          <RequestCard 
                            key={req.id} 
                            req={req} 
                            user={user}
                            helperCounts={helperCounts}
                            onAccept={handleAcceptRequest}
                            onChat={openChat}
                            onDeliver={handleMarkDelivered}
                            onCancelRequest={handleCancelRequest}
                            onUnassign={handleUnassignRequest}
                            onThankHelper={handleThankHelper}
                            onReport={handleReportRequest}
                            hasUnread={hasUnreadMsg(req.id)}
                            onPhotoClick={setLightboxImage}
                            lang={lang}
                          />
                        ))}
                      </div>
                    )
                  )}
                </>
              )}

              {/* Mobile-Only Impact Counter (desktop displays this in the left sidebar) */}
              {activeTab === 'feed' && !showNewRequestForm && !showNewTripForm && (
                <div className="lg:hidden mt-8 mb-6 flex justify-center animate-in fade-in">
                  <div className="bg-teal-50 px-5 py-3 rounded-2xl border border-teal-100 flex items-center gap-3 shadow-sm">
                    <div className="bg-teal-100 text-teal-600 p-2 rounded-full">
                      <HeartHandshake size={20} />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-teal-600 uppercase tracking-wider mb-0.5">
                        {isSv ? 'Gemenskapens kraft' : 'Community Impact'}
                      </p>
                      <p className="text-sm font-bold text-slate-700">
                        <span className="text-teal-700">{totalHelpedCount}</span>{' '}
                        {isSv ? 'grannar hjälpta hittills!' : 'neighbors helped so far!'}
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </main>
      <ImageLightbox imageUrl={lightboxImage} onClose={() => setLightboxImage(null)} />
      <LegalModal type={appLegalModal} onClose={() => setAppLegalModal(null)} lang={lang} />
    </div>
  );
}