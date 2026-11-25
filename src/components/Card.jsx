const Card = ({ children, bg = 'bg-spotify-card', className = '' }) => (
  <div className={`${bg} rounded-lg p-6 ${className}`}>{children}</div>
)
export default Card
