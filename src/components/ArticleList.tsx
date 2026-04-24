import React from 'react'
import Icon from './Icon'
import type { Article } from '../types'

interface ArticleListProps {
  articles: Article[]
  onUpdateQuantity: (id: string, delta: number) => void
  onRemove: (id: string) => void
}

const ArticleList: React.FC<ArticleListProps> = ({ articles, onUpdateQuantity, onRemove }) => {
  return (
    <div className="bg-ink-50 rounded-xl divide-y divide-white">
      {articles.map((article) => (
        <div key={article.id} className="flex items-center gap-3 p-3">
          <div className={`w-10 h-10 rounded-lg flex items-center justify-center font-bold text-lg ${
            article.color === 'amber' ? 'bg-amber-100 text-amber-700' :
            article.color === 'blue' ? 'bg-blue-100 text-blue-700' :
            'bg-emerald-100 text-emerald-700'
          }`}>
            {article.emoji}
          </div>
          <div className="flex-1 min-w-0">
            <div className="font-semibold text-sm">{article.name}</div>
            <div className="text-xs text-ink-500">{article.description}</div>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onUpdateQuantity(article.id, -1)}
              className="w-7 h-7 rounded-lg bg-white border border-ink-200 hover:bg-ink-100 text-sm font-bold"
            >
              −
            </button>
            <span className="w-10 text-center font-bold">{article.quantity}</span>
            <button
              type="button"
              onClick={() => onUpdateQuantity(article.id, 1)}
              className="w-7 h-7 rounded-lg bg-white border border-ink-200 hover:bg-ink-100 text-sm font-bold"
            >
              +
            </button>
          </div>
          <button
            type="button"
            onClick={() => onRemove(article.id)}
            className="text-ink-400 hover:text-red-500 ml-2"
          >
            <Icon name="close" />
          </button>
        </div>
      ))}
      <div className="p-3">
        <button type="button" className="w-full border-2 border-dashed border-ink-200 hover:border-brand-500 hover:text-brand-600 rounded-lg py-2 text-sm font-semibold text-ink-500 transition flex items-center justify-center gap-1.5">
          <Icon name="add" />
          Ajouter un article
        </button>
      </div>
    </div>
  )
}

export default ArticleList
