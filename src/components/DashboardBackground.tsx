export default function DashboardBackground() {
  return (
    <div className="scenic-bg pointer-events-none fixed inset-0 overflow-hidden z-0" aria-hidden="true">
      <div className="scenic-sky" />
      <div className="scenic-stars" />
      <div className="scenic-sun scenic-day-only" />
      <div className="scenic-moon scenic-night-only" />
      <div className="scenic-cloud scenic-cloud-1 scenic-day-only" />
      <div className="scenic-cloud scenic-cloud-2 scenic-day-only" />
      <div className="scenic-cloud scenic-cloud-3 scenic-day-only" />
      <div className="scenic-hills" />
      <div className="scenic-grass" />
      <div className="scenic-waves" />
    </div>
  );
}
