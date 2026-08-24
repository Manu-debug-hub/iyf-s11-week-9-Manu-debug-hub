import React from 'react'
import Button from '../Button/Button'

export default function ErrorMessage({ message = 'Something went wrong', onRetry }) {
  return (
    <div className="p-4 bg-red-50 border border-red-100 rounded">
      <div className="flex items-start space-x-3">
        <div className="text-red-600">⚠️</div>
        <div className="flex-1">
          <p className="text-red-800 font-medium">{message}</p>
          {onRetry && (
            <div className="mt-2">
              <Button onClick={onRetry} variant="outline">Try Again</Button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
