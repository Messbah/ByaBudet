import React, { useState } from 'react';
import { Car, ArrowRight, Clock, User, Trash2, HeartHandshake, Award, MapPin } from 'lucide-react';

export function TripForm({ onSubmit, onCancel, defaultFrom = '', defaultTo = '', lang = 'en' }) {
  const isSv = lang === 'sv';
  const [fromArea, setFromArea] = useState(defaultFrom);
  const [toArea, setToArea] = useState(defaultTo);
  const [departureWhen, setDepartureWhen] = useState('');
  const [notes, setNotes] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      fromArea: fromArea.trim(),
      toArea: toArea.trim(),
      departureWhen: departureWhen.trim(),
      notes: notes.trim()
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-6 rounded-2xl shadow-sm border border-emerald-100 mb-6 relative overflow-hidden animate-in fade-in slide-in-from-top-4 duration-300"
    >
      <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-emerald-400 to-teal-500"></div>
      <h3 className="text-xl font-bold mb-1 text-slate-800 mt-2 flex items-center gap-2">
        <Car size={20} className="text-emerald-600" />
        {isSv ? 'Erbjud en körning' : "Post an Upcoming Drive"}
      </h3>
      <p className="text-sm text-slate-500 mb-5">
        {isSv
          ? 'Berätta för grannar vart du ändå ska köra så att de kan be om ett litet ärende på vägen.'
          : "Let neighbors know where you're already driving so they can ask for a quick favor along your route."}
      </p>

      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">
              {isSv ? 'Kör från' : 'Driving From'}
            </label>
            <input
              required
              type="text"
              placeholder="e.g., Skellefteå"
              className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none text-sm"
              value={fromArea}
              onChange={(e) => setFromArea(e.target.value)}
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">
              {isSv ? 'Kör till' : 'Driving To'}
            </label>
            <input
              required
              type="text"
              placeholder="e.g., Boliden"
              className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none text-sm"
              value={toArea}
              onChange={(e) => setToArea(e.target.value)}
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">
            {isSv ? 'När åker du?' : 'Departure Time'}
          </label>
          <input
            required
            type="text"
            placeholder={isSv ? 't.ex. Idag kl 16:30' : 'e.g., Today around 16:30'}
            className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none text-sm"
            value={departureWhen}
            onChange={(e) => setDepartureWhen(e.target.value)}
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">
            {isSv ? 'Vad kan du ta med? (Valfritt)' : 'What can you pick up? (Optional)'}
          </label>
          <textarea
            rows="2"
            placeholder={
              isSv
                ? 't.ex. Kan stanna på ICA eller apoteket, har plats i bagageluckan.'
                : 'e.g., Stopping by ICA and pharmacy, plenty of trunk space.'
            }
            className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none text-sm resize-none"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
          />
        </div>

        <div className="flex gap-3 pt-2">
          <button
            type="button"
            onClick={onCancel}
            className="flex-1 py-3 px-4 bg-slate-100 text-slate-700 rounded-xl text-sm font-medium hover:bg-slate-200 transition-colors"
          >
            {isSv ? 'Avbryt' : 'Cancel'}
          </button>
          <button
            type="submit"
            className="flex-1 py-3 px-4 bg-emerald-600 text-white rounded-xl text-sm font-bold hover:bg-emerald-700 transition-colors shadow-sm flex items-center justify-center gap-2"
          >
            <Car size={18} /> {isSv ? 'Publicera resa' : 'Post Drive'}
          </button>
        </div>
      </div>
    </form>
  );
}

export function TripCard({
  trip,
  user,
  helperCount = 0,
  onRequestOnTrip,
  onDeleteTrip,
  onPhotoClick,
  lang = 'en'
}) {
  const isSv = lang === 'sv';
  const isMine = trip.driverId === user?.uid;

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-emerald-100 p-5 hover:shadow-md transition-all duration-200 flex flex-col h-full">
      <div className="flex justify-between items-start mb-3">
        <div className="flex items-center gap-3">
          <div
            className={`w-10 h-10 rounded-full bg-slate-100 border border-slate-200 flex flex-shrink-0 items-center justify-center overflow-hidden ${
              trip.driverPhoto ? 'cursor-pointer hover:opacity-80' : ''
            }`}
            onClick={() => trip.driverPhoto && onPhotoClick && onPhotoClick(trip.driverPhoto)}
          >
            {trip.driverPhoto ? (
              <img src={trip.driverPhoto} alt={trip.driverName} className="w-full h-full object-cover" />
            ) : (
              <User size={20} className="text-slate-400" />
            )}
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h4 className="font-bold text-slate-800 text-sm">
                {trip.driverName} {isMine ? (isSv ? '(Du)' : '(You)') : ''}
              </h4>
              {helperCount > 0 && (
                <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-teal-50 text-teal-700 border border-teal-100">
                  <Award size={10} />
                  {isSv ? `Hjälpt ${helperCount}` : `Helped ${helperCount}`}
                </span>
              )}
            </div>
            <p className="text-xs text-emerald-700 font-semibold flex items-center gap-1 mt-0.5">
              <Clock size={12} /> {trip.departureWhen}
            </p>
          </div>
        </div>

        <span className="bg-emerald-50 text-emerald-700 border border-emerald-100 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider flex items-center gap-1">
          <Car size={12} /> {isSv ? 'Kör snart' : 'Driving'}
        </span>
      </div>

      <div className="bg-slate-50 border border-slate-100 rounded-xl p-3 mb-3 flex items-center justify-between gap-2 text-sm font-bold text-slate-700">
        <span className="flex items-center gap-1.5 truncate">
          <MapPin size={14} className="text-emerald-600 flex-shrink-0" />
          {trip.fromArea}
        </span>
        <ArrowRight size={16} className="text-slate-400 flex-shrink-0" />
        <span className="truncate">{trip.toArea}</span>
      </div>

      {trip.notes && (
        <p className="text-sm text-slate-600 mb-4 pl-2 border-l-2 border-emerald-500 italic">
          "{trip.notes}"
        </p>
      )}

      <div className="border-t border-slate-100 pt-3 mt-auto">
        {isMine ? (
          <button
            type="button"
            onClick={() => onDeleteTrip(trip.id)}
            className="w-full bg-red-50 text-red-600 border border-red-100 px-4 py-2.5 rounded-xl text-xs font-bold hover:bg-red-100 transition-colors flex justify-center items-center gap-1.5"
          >
            <Trash2 size={14} /> {isSv ? 'Ta bort min resa' : 'Remove My Drive'}
          </button>
        ) : (
          <button
            type="button"
            onClick={() => onRequestOnTrip(trip)}
            className="w-full bg-emerald-600 text-white px-4 py-3 rounded-xl text-sm font-bold hover:bg-emerald-700 transition-colors shadow-sm flex justify-center items-center gap-2"
          >
            <HeartHandshake size={18} />
            {isSv ? 'Be om en tjänst på denna resa' : 'Ask for a Favor on This Drive'}
          </button>
        )}
      </div>
    </div>
  );
}
