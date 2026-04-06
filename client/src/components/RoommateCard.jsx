import { MapPin, IndianRupee, User, Utensils, Heart } from 'lucide-react';

const LIFESTYLE_ICONS = {
  'early-riser': '🌅', 'night-owl': '🦉', 'non-smoker': '🚭', 'pet-friendly': '🐾',
  'gym-goer': '🏋️', 'bookworm': '📚', 'music-lover': '🎵', 'social': '🎉',
};

const GENDER_COLORS = { male: '#60A5FA', female: '#F472B6', any: '#A78BFA' };

export default function RoommateCard({ post, onConnect }) {
  const initial = post.owner?.name?.charAt(0)?.toUpperCase() || '?';
  const genderColor = GENDER_COLORS[post.genderPreference] || '#A78BFA';

  return (
    <div className="roommate-card">
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 16, marginBottom: 20 }}>
        <div style={{ width: 56, height: 56, borderRadius: '50%', background: `linear-gradient(135deg, ${genderColor}, #7C3AED)`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22, fontWeight: 800, flexShrink: 0, boxShadow: `0 0 20px ${genderColor}40` }}>
          {initial}
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <h3 style={{ fontSize: 17, fontWeight: 700, color: '#fff', marginBottom: 4, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
            {post.owner?.name || 'Anonymous'}
          </h3>
          {post.owner?.college && (
            <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              🎓 {post.owner.college}
            </p>
          )}
        </div>
        <div style={{ background: 'rgba(124,58,237,0.25)', border: '1px solid rgba(124,58,237,0.4)', borderRadius: 10, padding: '4px 10px', fontSize: 12, color: '#c4b5fd', fontWeight: 600, flexShrink: 0 }}>
          {post.genderPreference === 'any' ? 'Any Gender' : post.genderPreference?.charAt(0).toUpperCase() + post.genderPreference?.slice(1)}
        </div>
      </div>

      {/* Title */}
      <h4 style={{ fontSize: 15, fontWeight: 600, color: '#e2e0ff', marginBottom: 10, lineHeight: 1.4 }}>
        {post.title}
      </h4>

      {/* Description */}
      <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.5)', lineHeight: 1.6, marginBottom: 18, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
        {post.description}
      </p>

      {/* Info Row */}
      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginBottom: 16 }}>
        <InfoChip icon={<MapPin size={13} />} label={post.city} />
        <InfoChip icon={<IndianRupee size={13} />} label={`₹${Number(post.budget).toLocaleString('en-IN')}/mo`} />
        <InfoChip icon={<Utensils size={13} />} label={post.foodHabits?.charAt(0).toUpperCase() + post.foodHabits?.slice(1)} />
      </div>

      {/* Lifestyle Tags */}
      {post.lifestyle?.length > 0 && (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 18 }}>
          {post.lifestyle.map(tag => (
            <span key={tag} style={{ background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.12)', borderRadius: 8, padding: '3px 10px', fontSize: 12, color: 'rgba(255,255,255,0.65)' }}>
              {LIFESTYLE_ICONS[tag] || '•'} {tag.replace('-', ' ')}
            </span>
          ))}
        </div>
      )}

      {/* Connect Button */}
      <button
        className="btn-primary"
        style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}
        onClick={() => onConnect && onConnect(post)}
      >
        <span>Connect</span>
        <Heart size={15} style={{ position: 'relative', zIndex: 1 }} />
      </button>
    </div>
  );
}

function InfoChip({ icon, label }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 13, color: '#a78bfa', background: 'rgba(124,58,237,0.15)', borderRadius: 8, padding: '4px 10px' }}>
      <span style={{ color: '#7C3AED' }}>{icon}</span>
      {label}
    </div>
  );
}
