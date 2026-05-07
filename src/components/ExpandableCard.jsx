import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

const ExpandableCard = ({ task }) => {
    const [isExpanded, setIsExpanded] = useState(false);

    return (
        <div 
            className={`task-card ${isExpanded ? 'expanded' : ''}`}
            onClick={() => setIsExpanded(!isExpanded)}
        >
            <div className="task-header">
                <h3 className="task-title">{task.title}</h3>
                <div className={`status-badge status-${task.status}`}>
                    {task.status.replace('-', ' ')}
                </div>
            </div>
            
            <p className="task-short">
                {task.short}
            </p>

            {isExpanded && (
                <div className="task-full">
                    {task.full}
                </div>
            )}

            <div style={{ 
                marginTop: '12px', 
                display: 'flex', 
                justifyContent: 'center',
                color: '#64748b'
            }}>
                {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
            </div>
        </div>
    );
};

export default ExpandableCard;
