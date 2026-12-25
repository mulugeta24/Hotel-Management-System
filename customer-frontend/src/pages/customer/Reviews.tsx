import React, { useState } from 'react';
import { Edit3, MessageSquare, Star } from 'lucide-react';
import { useCustomer } from '../../context/CustomerContext';

export const CustomerReviews: React.FC = () => {
  const { reviews, reservations, addReview, editReview, theme } = useCustomer();
  const completedStays = reservations.filter((r) => r.status === 'Completed');

  const [targetName, setTargetName] = useState(
    completedStays[0]?.roomName
      ? `${completedStays[0].roomName} (${completedStays[0].id})`
      : 'Executive Suite Stay'
  );
  const [overallRating, setOverallRating] = useState(5);
  const [roomRating, setRoomRating] = useState(5);
  const [foodRating, setFoodRating] = useState(5);
  const [serviceRating, setServiceRating] = useState(5);
  const [comment, setComment] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);

  const isDark = theme === 'dark';
  const cardBg = isDark
    ? 'bg-[#0f241f] border-white/10 text-white'
    : 'bg-white border-[#E8DDCB] text-[#101614]';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!comment.trim()) return;
    if (editingId) {
      editReview(editingId, comment.trim(), overallRating);
      setEditingId(null);
    } else {
      await addReview({
        targetType: 'Room',
        targetName,
        referenceId: completedStays[0]?.id || 'RES-9104',
        overallRating,
        roomRating,
        foodRating,
        serviceRating,
        cleanlinessRating: 5,
        staffRating: 5,
        valueRating: 5,
        comment: comment.trim(),
      });
    }
    setComment('');
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <form onSubmit={handleSubmit} className={`lg:col-span-5 rounded-3xl border p-6 space-y-4 shadow-xs ${cardBg}`}>
        <h3 className="font-display text-2xl font-bold">
          {editingId ? 'Edit Your Review' : 'Rate a Completed Experience'}
        </h3>
        <div className="text-xs space-y-3">
          <div>
            <label className="font-bold block mb-1">Completed Stay / Order</label>
            <input
              type="text"
              value={targetName}
              onChange={(e) => setTargetName(e.target.value)}
              className="w-full rounded-xl border border-[#E8DDCB] bg-[#FAF7F0] px-3 py-2 text-[#062D26]"
            />
          </div>

          {[
            { label: 'Overall Experience', val: overallRating, set: setOverallRating },
            { label: 'Room & Cleanliness', val: roomRating, set: setRoomRating },
            { label: 'Food & Dining', val: foodRating, set: setFoodRating },
            { label: 'Staff Hospitality', val: serviceRating, set: setServiceRating },
          ].map((row) => (
            <div key={row.label} className="flex items-center justify-between">
              <span className="font-semibold">{row.label}</span>
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((s) => (
                  <button key={s} type="button" onClick={() => row.set(s)} className="cursor-pointer">
                    <Star
                      className={`h-4 w-4 ${
                        row.val >= s ? 'fill-[#D4AF76] text-[#D4AF76]' : 'text-gray-300'
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>
          ))}

          <textarea
            rows={3}
            required
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="Share your feedback on room comfort, cuisine, and hospitality..."
            className="w-full rounded-xl border border-[#E8DDCB] bg-[#FAF7F0] p-3 text-[#062D26]"
          />
        </div>
        <button type="submit" className="btn-primary w-full rounded-xl py-3 text-xs font-bold uppercase cursor-pointer">
          {editingId ? 'Save Updated Review' : 'Publish Review'}
        </button>
      </form>

      <div className="lg:col-span-7 space-y-4">
        {reviews.map((rev) => (
          <div key={rev.id} className={`rounded-3xl border p-6 space-y-3 shadow-xs ${cardBg}`}>
            <div className="flex items-start justify-between">
              <div>
                <h4 className="font-display text-xl font-bold">{rev.targetName}</h4>
                <p className="text-xs opacity-60">{rev.createdAt}</p>
              </div>
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1 rounded-full bg-[#D4AF76]/20 px-2.5 py-0.5 text-xs font-bold text-[#B88646]">
                  <Star className="h-3.5 w-3.5 fill-[#D4AF76]" /> {rev.overallRating}.0
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setEditingId(rev.id);
                    setComment(rev.comment);
                    setOverallRating(rev.overallRating);
                  }}
                  className="p-1.5 rounded-lg hover:bg-black/5 cursor-pointer"
                  aria-label="Edit review"
                >
                  <Edit3 className="h-4 w-4" />
                </button>
              </div>
            </div>

            <p className="text-sm opacity-85">{rev.comment}</p>

            {rev.managementResponse && (
              <div className="rounded-2xl border border-[#176B50]/25 bg-[#176B50]/10 p-3.5 text-xs">
                <p className="font-bold text-[#176B50] flex items-center gap-1.5 mb-1">
                  <MessageSquare className="h-3.5 w-3.5" /> Hotel Management Response
                </p>
                <p>{rev.managementResponse}</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
