import { Clock, Loader2, CheckCircle2 } from 'lucide-react';

const STATUS_CONFIG = {
  Pending: {
    className: 'badge-pending',
    Icon: Clock,
  },
  'In Progress': {
    className: 'badge-progress',
    Icon: Loader2,
  },
  Resolved: {
    className: 'badge-resolved',
    Icon: CheckCircle2,
  },
};

const StatusBadge = ({ status }) => {
  const config = STATUS_CONFIG[status] || STATUS_CONFIG.Pending;
  const { Icon } = config;

  return (
    <span className={`badge ${config.className}`}>
      <Icon size={13} />
      {status}
    </span>
  );
};

export default StatusBadge;
