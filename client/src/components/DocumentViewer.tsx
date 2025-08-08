import React, { useState, useEffect } from 'react';
import { X, ChevronLeft, ChevronRight, Search, Copy, Printer } from 'lucide-react';
import { Document } from '../types';

interface DocumentViewerProps {
  document: Document;
  onClose: () => void;
  highlightRange?: { from: number; to: number };
}

const DocumentViewer: React.FC<DocumentViewerProps> = ({ 
  document, 
  onClose, 
  highlightRange 
}) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(3);
  const [documentContent, setDocumentContent] = useState<string>('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadDocumentContent();
  }, [document]);

  const loadDocumentContent = async () => {
    setIsLoading(true);
    try {
      // Simulate document content loading
      // In a real implementation, you would fetch the actual document content
      const mockContent = `
        GOOGLE MAPS PLATFORM RESELLER AGREEMENT

        RESELLER AGREEMENT

        This Reseller Agreement (the "Agreement") is entered into as of 3rd December 2021 (the "Effective Date") by and between:

        XYZ Pte Ltd, a company incorporated in Singapore with its registered office at 123 Business Street, Singapore 123456 ("Reseller")

        and

        MediaAgility Pte. Ltd., a company incorporated in Singapore with its registered office at 456 Tech Avenue, Singapore 654321 ("Google Partner")

        WHEREAS, Google Partner is authorized to resell Google Maps Platform services;

        AND WHEREAS, Reseller wishes to purchase Google Maps Platform services from Google Partner;

        NOW, THEREFORE, in consideration of the mutual promises contained herein, the parties agree as follows:

        1. Services

        1.1 Google Partner shall provide Reseller with access to Google Maps Platform services in accordance with the Google Maps Platform Terms of Service available at https://cloud.google.com/maps-platform/terms/.

        1.2 Reseller shall use the services solely for its internal business purposes and shall not resell or redistribute the services to third parties without prior written consent from Google Partner.

        2. Google Terms Incorporated

        2.1 Definitions

        For the purposes of this Agreement, the following terms shall have the meanings set forth below:

        (a) "Google Maps Platform Terms of Service" means the terms available at https://cloud.google.com/maps-platform/terms/maps-controller-terms/

        (b) "Acceptable Use Policy" means the policy available at https://cloud.google.com/maps-platform/terms/aup/

        (c) "Service Specific Terms" means any additional terms applicable to specific Google Maps Platform services.

        2.2 Incorporation

        The Google Maps Platform Terms of Service, Acceptable Use Policy, and Service Specific Terms are hereby incorporated by reference into this Agreement and shall govern the use of the services.

        3. Payment Terms

        3.1 Reseller shall pay Google Partner for the services in accordance with the pricing schedule provided by Google Partner.

        3.2 All payments shall be due within 30 days of receipt of invoice.

        4. Term and Termination

        4.1 This Agreement shall commence on the Effective Date and continue for a period of one (1) year unless earlier terminated in accordance with this Section 4.

        4.2 Either party may terminate this Agreement upon 30 days written notice to the other party.

        4.3 This Agreement may be terminated immediately by either party if the other party breaches any material provision of this Agreement and fails to cure such breach within 15 days of receiving written notice thereof.

        5. Confidentiality

        5.1 Each party shall maintain the confidentiality of any proprietary or confidential information received from the other party.

        5.2 The obligations of confidentiality shall survive the termination of this Agreement for a period of three (3) years.

        6. Limitation of Liability

        6.1 In no event shall either party be liable for any indirect, incidental, special, consequential, or punitive damages.

        6.2 The total liability of either party under this Agreement shall not exceed the amount paid by Reseller to Google Partner in the 12 months preceding the claim.

        7. Governing Law

        7.1 This Agreement shall be governed by and construed in accordance with the laws of Singapore.

        7.2 Any disputes arising out of or in connection with this Agreement shall be resolved through binding arbitration in Singapore.

        IN WITNESS WHEREOF, the parties have executed this Agreement as of the Effective Date.

        XYZ Pte Ltd

        By: _________________________
        Name: John Smith
        Title: Chief Executive Officer
        Date: 3rd December 2021

        MediaAgility Pte. Ltd.

        By: _________________________
        Name: Jane Doe
        Title: Managing Director
        Date: 3rd December 2021
      `;
      
      setDocumentContent(mockContent);
      setTotalPages(3);
    } catch (error) {
      console.error('Error loading document content:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const highlightText = (text: string, from: number, to: number) => {
    if (!from || !to) return text;
    
    const before = text.substring(0, from);
    const highlighted = text.substring(from, to);
    const after = text.substring(to);
    
    return (
      <>
        {before}
        <span className="document-highlight">{highlighted}</span>
        {after}
      </>
    );
  };

  const handlePreviousPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  const handleNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  const handleCopyText = () => {
    navigator.clipboard.writeText(documentContent);
  };

  const handlePrint = () => {
    window.print();
  };

  if (isLoading) {
    return (
      <div className="w-96 bg-white border-l border-gray-200 flex flex-col">
        <div className="flex items-center justify-between p-4 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Loading...</h2>
          <button
            onClick={onClose}
            className="p-1 rounded-md hover:bg-gray-100 transition-colors duration-200"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>
        <div className="flex-1 flex items-center justify-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-96 bg-white border-l border-gray-200 flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-gray-200">
        <div className="flex-1">
          <h2 className="text-lg font-semibold text-gray-900">Document 1</h2>
          <p className="text-sm text-gray-500">{document.name}</p>
        </div>
        <button
          onClick={onClose}
          className="p-1 rounded-md hover:bg-gray-100 transition-colors duration-200"
        >
          <X className="w-5 h-5 text-gray-500" />
        </button>
      </div>

      {/* Document Content */}
      <div className="flex-1 overflow-y-auto p-4">
        <div className="prose prose-sm max-w-none">
          {highlightRange ? 
            highlightText(documentContent, highlightRange.from, highlightRange.to) :
            documentContent
          }
        </div>
      </div>

      {/* Footer Controls */}
      <div className="border-t border-gray-200 p-4">
        <div className="flex items-center justify-between">
          {/* Pagination */}
          <div className="flex items-center space-x-2">
            <button
              onClick={handlePreviousPage}
              disabled={currentPage === 1}
              className="p-1 rounded-md hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="text-sm text-gray-600">
              {currentPage} of {totalPages}
            </span>
            <button
              onClick={handleNextPage}
              disabled={currentPage === totalPages}
              className="p-1 rounded-md hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center space-x-2">
            <button
              onClick={handleCopyText}
              className="p-1 rounded-md hover:bg-gray-100 transition-colors duration-200"
              title="Copy text"
            >
              <Copy className="w-4 h-4 text-gray-500" />
            </button>
            <button
              onClick={handlePrint}
              className="p-1 rounded-md hover:bg-gray-100 transition-colors duration-200"
              title="Print"
            >
              <Printer className="w-4 h-4 text-gray-500" />
            </button>
            <button
              className="p-1 rounded-md hover:bg-gray-100 transition-colors duration-200"
              title="Search"
            >
              <Search className="w-4 h-4 text-gray-500" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DocumentViewer;