import React from 'react';
import './ContentSelector.css';

/**
 * Content Selector Component
 * Allows users to choose content style: short, casual, descriptive, or story
 */
const ContentSelector = ({ selectedStyle, onStyleChange }) => {
    const styles = [
        {
            id: 'short',
            icon: '⚡',
            title: 'Short',
            description: 'Quick highlights',
            time: '~20s'
        },
        {
            id: 'casual',
            icon: '💬',
            title: 'Casual',
            description: 'Friendly insights',
            time: '~45s'
        },
        {
            id: 'descriptive',
            icon: '📚',
            title: 'Descriptive',
            description: 'Detailed information',
            time: '~90s'
        },
        {
            id: 'story',
            icon: '📜',
            title: 'Story',
            description: 'Immersive narrative',
            time: '~2min'
        }
    ];

    return (
        <div className="content-selector">
            <h3 className="selector-title">Choose Your Experience</h3>
            <div className="selector-grid">
                {styles.map((style) => (
                    <button
                        key={style.id}
                        className={`selector-btn ${selectedStyle === style.id ? 'active' : ''}`}
                        onClick={() => onStyleChange(style.id)}
                    >
                        <span className="selector-icon">{style.icon}</span>
                        <div className="selector-info">
                            <h4>{style.title}</h4>
                            <p className="selector-desc">{style.description}</p>
                            <span className="selector-time">{style.time}</span>
                        </div>
                    </button>
                ))}
            </div>
        </div>
    );
};

export default ContentSelector;
