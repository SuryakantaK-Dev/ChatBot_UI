import React from 'react';
import { X, FileText, Download } from 'lucide-react';
import { Document } from '../types';

interface DocumentListProps {
  documents: Document[];
  onDocumentSelect: (document: Document) => void;
  onClose: () => void;
}

const DocumentList: React.FC<DocumentListProps> = ({ documents, onDocumentSelect, onClose }) => {
  const getFileIcon = (fileName: string) => {
    const extension = fileName.split('.').pop()?.toLowerCase();
    switch (extension) {
      case 'pdf':
        return '📄';
      case 'docx':
      case 'doc':
        return '📝';
      case 'xlsx':
      case 'xls':
        return '📊';
      case 'csv':
        return '📋';
      default:
        return '📄';
    }
  };

  const formatFileName = (fileName: string) => {
    if (fileName.length > 30) {
      return fileName.substring(0, 30) + '...';
    }
    return fileName;
  };

  return (
    <div className="w-80 bg-white border-l border-gray-200 flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-gray-200">
        <h2 className="text-lg font-semibold text-gray-900">All Documents</h2>
        <button
          onClick={onClose}
          className="p-1 rounded-md hover:bg-gray-100 transition-colors duration-200"
        >
          <X className="w-5 h-5 text-gray-500" />
        </button>
      </div>

      {/* Document List */}
      <div className="flex-1 overflow-y-auto p-4">
        {documents.length === 0 ? (
          <div className="text-center text-gray-500 py-8">
            <FileText className="w-12 h-12 mx-auto mb-4 text-gray-300" />
            <p>No documents available</p>
          </div>
        ) : (
          <div className="space-y-3">
            {documents.map((document, index) => (
              <div
                key={index}
                className="flex items-center space-x-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors duration-200"
                onClick={() => onDocumentSelect(document)}
              >
                <div className="text-2xl">{getFileIcon(document.name)}</div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 truncate">
                    {formatFileName(document.name)}
                  </p>
                  <p className="text-xs text-gray-500">
                    Document {index + 1}
                  </p>
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    window.open(document.link, '_blank');
                  }}
                  className="p-1 rounded-md hover:bg-gray-200 transition-colors duration-200"
                  title="Download"
                >
                  <Download className="w-4 h-4 text-gray-500" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="p-4 border-t border-gray-200">
        <p className="text-xs text-gray-500 text-center">
          {documents.length} document{documents.length !== 1 ? 's' : ''} available
        </p>
      </div>
    </div>
  );
};

export default DocumentList;