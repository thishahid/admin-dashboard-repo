import React from 'react';
import { supabase } from '../lib/supabase';
import { Trash2, Eye, MoreVertical } from 'lucide-react';

export default function FeedbackTable({ feedback, onUpdate }) {
  
  const handleUpdate = async (id, field, value) => {
    const { error } = await supabase
      .from('feedback')
      .update({ [field]: value })
      .eq('id', id);
    
    if (!error) onUpdate(); // Refresh data
  };

  const handleDelete = async (id) => {
    if (confirm('Are you sure you want to delete this feedback?')) {
      const { error } = await supabase.from('feedback').delete().eq('id', id);
      if (!error) onUpdate();
    }
  };

  return (
    <div className="bg-surface border border-surface-border rounded-xl overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-text-secondary">
          <thead className="bg-bg-secondary text-xs uppercase font-bold">
            <tr>
              <th className="px-6 py-4">Date</th>
              <th className="px-6 py-4">User</th>
              <th className="px-6 py-4">Category / Subject</th>
              <th className="px-6 py-4">Rating</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4">Priority</th>
              <th className="px-6 py-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-surface-border">
            {feedback.map((item) => (
              <tr key={item.id} className="hover:bg-surface-hover transition-colors">
                <td className="px-6 py-4 whitespace-nowrap">
                  {new Date(item.created_at).toLocaleDateString()}
                </td>
                <td className="px-6 py-4">
                  <div className="font-medium text-text-primary">{item.customer_name || item.user_id?.slice(0,5)}</div>
                  <div className="text-xs opacity-75">{item.customer_email}</div>
                </td>
                <td className="px-6 py-4 max-w-xs">
                  <span className="inline-block px-2 py-1 rounded text-xs font-medium bg-surface-border mb-1 capitalize">
                    {item.category}
                  </span>
                  <div className="truncate">{item.subject}</div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex text-accent text-xs">
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className={i < item.rating ? 'opacity-100' : 'opacity-30'}>★</span>
                    ))}
                  </div>
                </td>
                
                {/* Status Dropdown (Labeling) */}
                <td className="px-6 py-4">
                  <select
                    value={item.status}
                    onChange={(e) => handleUpdate(item.id, 'status', e.target.value)}
                    className={`text-xs px-2 py-1 rounded border-0 bg-bg-secondary text-text-primary outline-none cursor-pointer
                      ${item.status === 'resolved' ? 'text-green-400' : item.status === 'urgent' ? 'text-red-400' : 'text-accent'}
                    `}
                  >
                    <option value="new">New</option>
                    <option value="in_progress">In Progress</option>
                    <option value="resolved">Resolved</option>
                    <option value="closed">Closed</option>
                  </select>
                </td>

                {/* Priority Dropdown (Labeling) */}
                <td className="px-6 py-4">
                  <select
                    value={item.priority}
                    onChange={(e) => handleUpdate(item.id, 'priority', e.target.value)}
                    className="text-xs px-2 py-1 rounded border-0 bg-bg-secondary text-text-primary outline-none cursor-pointer"
                  >
                    <option value="low">Low</option>
                    <option value="normal">Normal</option>
                    <option value="high">High</option>
                    <option value="urgent">Urgent</option>
                  </select>
                </td>

                <td className="px-6 py-4 text-right">
                  <button onClick={() => handleDelete(item.id)} className="p-2 hover:bg-red-500/20 text-text-muted hover:text-red-500 rounded-lg transition-colors">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}