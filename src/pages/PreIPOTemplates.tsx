import React, { useState, useEffect } from 'react';
import { FileText, Mail, Download, Eye, Send } from 'lucide-react';
import {
  emailTemplates,
  documentTemplates,
  getSampleTemplateData,
  populateTemplate,
  loadTemplate,
  generatePDF,
  sendTestEmail,
  type TemplateData
} from '../utils/templateUtils';

export default function PreIPOTemplates() {
  const [activeTab, setActiveTab] = useState<'emails' | 'documents'>('emails');
  const [selectedTemplate, setSelectedTemplate] = useState<string | null>(null);
  const [templateContent, setTemplateContent] = useState<string>('');
  const [populatedContent, setPopulatedContent] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const [testEmail, setTestEmail] = useState('');
  const [sending, setSending] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);

  const sampleData = getSampleTemplateData();

  const loadAndPopulateTemplate = async (templateFile: string, isEmail: boolean) => {
    setLoading(true);
    setMessage(null);
    try {
      const basePath = isEmail ? '/src/templates/preipo/emails' : '/src/templates/preipo/docs';
      const template = await loadTemplate(`${basePath}/${templateFile}`);
      setTemplateContent(template);
      const populated = populateTemplate(template, sampleData);
      setPopulatedContent(populated);
    } catch (error) {
      console.error('Error loading template:', error);
      setMessage({ type: 'error', text: 'Failed to load template. Make sure the file exists.' });
    } finally {
      setLoading(false);
    }
  };

  const handleTemplateSelect = async (templateFile: string) => {
    setSelectedTemplate(templateFile);
    await loadAndPopulateTemplate(templateFile, activeTab === 'emails');
  };

  const handlePreview = () => {
    if (!populatedContent) return;

    const previewWindow = window.open('', '_blank');
    if (!previewWindow) {
      alert('Please allow popups to preview templates');
      return;
    }

    previewWindow.document.write(populatedContent);
    previewWindow.document.close();
  };

  const handleDownloadPDF = () => {
    if (!populatedContent) return;
    generatePDF(populatedContent, selectedTemplate || 'template.pdf');
  };

  const handleSendTest = async () => {
    if (!testEmail || !populatedContent || !selectedTemplate) return;

    setSending(true);
    setMessage(null);

    const template = emailTemplates.find(t => t.file === selectedTemplate);
    const subject = template ? populateTemplate(template.subject, sampleData) : 'Test Email';

    const result = await sendTestEmail(populatedContent, sampleData, testEmail, subject);

    setMessage({
      type: result.success ? 'success' : 'error',
      text: result.message
    });

    setSending(false);

    if (result.success) {
      setTestEmail('');
    }
  };

  const currentTemplates = activeTab === 'emails' ? emailTemplates : documentTemplates;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          <h1 className="text-4xl font-bold text-slate-800 mb-4">Pre-IPO Template Manager</h1>
          <p className="text-slate-600 text-lg">
            View, test, and generate PDFs from your email and document templates
          </p>
        </div>

        {/* Tabs */}
        <div className="flex gap-4 mb-6">
          <button
            onClick={() => {
              setActiveTab('emails');
              setSelectedTemplate(null);
              setTemplateContent('');
              setPopulatedContent('');
            }}
            className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all ${
              activeTab === 'emails'
                ? 'bg-blue-600 text-white shadow-lg'
                : 'bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            <Mail className="w-5 h-5" />
            Email Templates ({emailTemplates.length})
          </button>
          <button
            onClick={() => {
              setActiveTab('documents');
              setSelectedTemplate(null);
              setTemplateContent('');
              setPopulatedContent('');
            }}
            className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all ${
              activeTab === 'documents'
                ? 'bg-blue-600 text-white shadow-lg'
                : 'bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            <FileText className="w-5 h-5" />
            Document Templates ({documentTemplates.length})
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Template List */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h2 className="text-xl font-bold text-slate-800 mb-4">
                {activeTab === 'emails' ? 'Email Templates' : 'Document Templates'}
              </h2>
              <div className="space-y-2">
                {currentTemplates.map((template) => (
                  <button
                    key={template.id}
                    onClick={() => handleTemplateSelect(template.file)}
                    className={`w-full text-left p-4 rounded-xl transition-all ${
                      selectedTemplate === template.file
                        ? 'bg-blue-50 border-2 border-blue-600'
                        : 'bg-slate-50 hover:bg-slate-100 border-2 border-transparent'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div className={`mt-1 ${selectedTemplate === template.file ? 'text-blue-600' : 'text-slate-400'}`}>
                        {activeTab === 'emails' ? <Mail className="w-5 h-5" /> : <FileText className="w-5 h-5" />}
                      </div>
                      <div className="flex-1">
                        <div className="font-semibold text-slate-800 text-sm mb-1">
                          {template.id}. {template.name}
                        </div>
                        <div className="text-xs text-slate-500">
                          {'subject' in template ? template.subject : template.type}
                        </div>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Preview Area */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-lg p-6">
              {!selectedTemplate ? (
                <div className="text-center py-20">
                  <div className="text-slate-300 mb-4">
                    {activeTab === 'emails' ? <Mail className="w-20 h-20 mx-auto" /> : <FileText className="w-20 h-20 mx-auto" />}
                  </div>
                  <h3 className="text-xl font-semibold text-slate-700 mb-2">
                    Select a template to preview
                  </h3>
                  <p className="text-slate-500">
                    Choose a template from the list to view and test it
                  </p>
                </div>
              ) : loading ? (
                <div className="text-center py-20">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
                  <p className="text-slate-600">Loading template...</p>
                </div>
              ) : (
                <>
                  {/* Actions */}
                  <div className="flex flex-wrap gap-3 mb-6">
                    <button
                      onClick={handlePreview}
                      className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                    >
                      <Eye className="w-4 h-4" />
                      Preview in New Tab
                    </button>
                    <button
                      onClick={handleDownloadPDF}
                      className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                    >
                      <Download className="w-4 h-4" />
                      Print / Save as PDF
                    </button>
                    {activeTab === 'emails' && (
                      <div className="flex gap-2 ml-auto">
                        <input
                          type="email"
                          value={testEmail}
                          onChange={(e) => setTestEmail(e.target.value)}
                          placeholder="your@email.com"
                          className="px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                        <button
                          onClick={handleSendTest}
                          disabled={!testEmail || sending}
                          className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          <Send className="w-4 h-4" />
                          {sending ? 'Sending...' : 'Send Test'}
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Message */}
                  {message && (
                    <div className={`mb-4 p-4 rounded-lg ${
                      message.type === 'success' ? 'bg-green-50 text-green-800' : 'bg-red-50 text-red-800'
                    }`}>
                      {message.text}
                    </div>
                  )}

                  {/* Preview */}
                  <div className="border-2 border-slate-200 rounded-lg overflow-hidden">
                    <iframe
                      srcDoc={populatedContent}
                      className="w-full"
                      style={{ height: '600px' }}
                      title="Template Preview"
                    />
                  </div>

                  {/* Sample Data Info */}
                  <div className="mt-6 p-4 bg-slate-50 rounded-lg">
                    <h3 className="font-semibold text-slate-700 mb-2 text-sm">
                      Using Sample Data:
                    </h3>
                    <div className="grid grid-cols-2 gap-2 text-xs text-slate-600">
                      <div><span className="font-medium">Client:</span> {sampleData.client_first_name} {sampleData.client_last_name}</div>
                      <div><span className="font-medium">Opportunity:</span> {sampleData.opportunity_name}</div>
                      <div><span className="font-medium">Amount:</span> {sampleData.currency}{sampleData.allocation_amount}</div>
                      <div><span className="font-medium">Email:</span> {sampleData.client_email}</div>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Info Box */}
        <div className="mt-8 bg-blue-50 border border-blue-200 rounded-2xl p-6">
          <h3 className="text-lg font-semibold text-blue-900 mb-2">📚 Template System</h3>
          <p className="text-blue-800 mb-4">
            All templates use dynamic placeholders like <code className="bg-blue-100 px-2 py-1 rounded">{'{{client_first_name}}'}</code> that are replaced with real data when sending.
          </p>
          <ul className="text-blue-800 space-y-1 text-sm">
            <li>✓ <strong>{emailTemplates.length} email templates</strong> covering the entire Pre-IPO workflow</li>
            <li>✓ <strong>{documentTemplates.length} document templates</strong> ready for PDF generation</li>
            <li>✓ All templates are compliance-aware with proper risk warnings</li>
            <li>✓ Mobile-responsive and print-optimized</li>
            <li>✓ British English throughout</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
