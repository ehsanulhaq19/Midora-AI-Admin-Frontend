'use client'

import { useEffect, useState } from 'react'
import CustomButton from '../common/Button/CustomButton'
import CustomInput from '../common/Input/CustomInput'
import { CustomSelect } from '../common/Input/CustomSelect'
import { useReports } from '@/hooks/use-reports'
import type { GenerateReportRequest } from '@/api/reports'

interface GenerateReportProps {
  onSuccess?: () => void
  onCancel?: () => void
}

export default function GenerateReport({
  onSuccess,
  onCancel,
}: GenerateReportProps) {
  const { reportTypes, loading: isLoading, error: hookError, fetchReportTypes, generateNewReport } = useReports()
  const [subTypes, setSubTypes] = useState<string[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [successMessage, setSuccessMessage] = useState<string | null>(null)

  const [formData, setFormData] = useState({
    report_type: '',
    report_sub_type: '',
    date_range_start: '',
    date_range_end: '',
    format: 'pdf',
  })

  // Fetch available report types on mount
  useEffect(() => {
    fetchReportTypes().catch((err) => {
      console.error('Failed to fetch report types:', err)
      setError(err?.error_message || 'Failed to load report types')
    })
  }, [fetchReportTypes])

  // Update sub-types when report type changes
  useEffect(() => {
    if (formData.report_type) {
      const selectedType = reportTypes.find(
        (t) => t.type === formData.report_type,
      )
      const newSubTypes = selectedType?.sub_types || []
      setSubTypes(newSubTypes)
      console.log('Updated sub-types:', newSubTypes)
      // Reset sub-type selection
      setFormData((prev) => ({ ...prev, report_sub_type: '' }))
    } else {
      setSubTypes([])
    }
  }, [formData.report_type, reportTypes])

  const handleInputChange = (
    field: keyof typeof formData,
    value: string | React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    // Extract value if it's an event object (from CustomSelect)
    const actualValue = typeof value === 'string' 
      ? value 
      : (value as any).target?.value || ''
    
    setFormData((prev) => ({ ...prev, [field]: actualValue }))
    setError(null)
  }

  const validateForm = (): boolean => {
    if (!formData.report_type) {
      setError('Please select a report type')
      return false
    }
    if (!formData.report_sub_type) {
      setError('Please select a report sub-type')
      return false
    }
    if (!formData.date_range_start) {
      setError('Please select a start date')
      return false
    }
    if (!formData.date_range_end) {
      setError('Please select an end date')
      return false
    }
    if (new Date(formData.date_range_start) >= new Date(formData.date_range_end)) {
      setError('End date must be after start date')
      return false
    }
    return true
  }

  const handleGenerateReport = async () => {
    if (!validateForm()) {
      return
    }

    setLoading(true)
    setError(null)

    try {
      await generateNewReport(formData as GenerateReportRequest)
      setSuccessMessage('Report generated successfully!')
      setTimeout(() => {
        setSuccessMessage(null)
        // Reset form
        setFormData({
          report_type: '',
          report_sub_type: '',
          date_range_start: '',
          date_range_end: '',
          format: 'pdf',
        })
        onSuccess?.()
      }, 2000)
    } catch (err: any) {
      setError(
        err?.error_message || (err instanceof Error ? err.message : 'Failed to generate report'),
      )
    } finally {
      setLoading(false)
    }
  }

  const reportTypeOptions = reportTypes.map((type) => ({
    value: type.type,
    label: type.type.replace(/_/g, ' ').toUpperCase(),
  }))

  const subTypeOptions = subTypes.map((subType) => ({
    value: subType,
    label: subType.replace(/_/g, ' ').toUpperCase(),
  }))

  const formatOptions = [
    { value: 'pdf', label: 'PDF' },
    { value: 'csv', label: 'CSV' },
    { value: 'xlsx', label: 'XLSX' },
    { value: 'docx', label: 'DOCX' },
  ]

  return (
    <div className="flex flex-col gap-9 h-full">
      {error && (
        <div className="p-4 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
          {error}
        </div>
      )}

      {successMessage && (
        <div className="p-4 bg-green-50 border border-green-200 rounded-lg text-green-700 text-sm">
          {successMessage}
        </div>
      )}

      <div className="flex flex-col gap-4">
        <p className="text-[var(--Color-Text-Text-Primary,rgba(41,50,65,0.9))] font-['Poppins'] text-[16px] font-semibold leading-[22.4px] tracking-[-0.8px]">
          Report Type
        </p>
        <CustomSelect
          variant="secondary"
          textStart={true}
          options={reportTypeOptions}
          placeholder="Select Report Type"
          value={formData.report_type}
          onChange={(value) => handleInputChange('report_type', value)}
        />
      </div>

      <div className="flex flex-col gap-4">
        <p className="text-[var(--Color-Text-Text-Primary,rgba(41,50,65,0.9))] font-['Poppins'] text-[16px] font-semibold leading-[22.4px] tracking-[-0.8px]">
          Report Sub-Type
        </p>
        <CustomSelect
          variant="secondary"
          textStart={true}
          options={subTypeOptions && subTypeOptions.length > 0 ? subTypeOptions : [{ value: '', label: 'No sub-types available' }]}
          placeholder="Select Report Sub-Type"
          disabled={!formData.report_type || subTypeOptions.length === 0}
          value={formData.report_sub_type}
          onChange={(value) => handleInputChange('report_sub_type', value)}
        />
      </div>

      <div className="flex flex-col gap-4">
        <p className="text-[var(--Color-Text-Text-Primary,rgba(41,50,65,0.9))] font-['Poppins'] text-[16px] font-semibold leading-[22.4px] tracking-[-0.8px]">
          Date Range
        </p>
        <div className="flex items-center justify-center gap-4">
          <input
            type="date"
            className="flex-1 dark:bg-transparent px-[24px] py-[12px] rounded-[12px] border dark:border-[color:var(--tokens-color-border-border-inactive)] text-base font-normal dark:placeholder-[color:var(--tokens-color-text-text-neutral)] leading-[140%] text-black focus:outline-none cursor-pointer"
            placeholder="Start Date"
            value={formData.date_range_start}
            onChange={(e) => handleInputChange('date_range_start', e.target.value)}
          />
          <span className="text-gray-400">to</span>
          <input
            type="date"
            className="flex-1 dark:bg-transparent px-[24px] py-[12px] rounded-[12px] border dark:border-[color:var(--tokens-color-border-border-inactive)] text-base font-normal dark:placeholder-[color:var(--tokens-color-text-text-neutral)] leading-[140%] text-black focus:outline-none cursor-pointer"
            placeholder="End Date"
            value={formData.date_range_end}
            onChange={(e) => handleInputChange('date_range_end', e.target.value)}
          />
        </div>
      </div>

      <div className="flex flex-col gap-4">
        <p className="text-[var(--Color-Text-Text-Primary,rgba(41,50,65,0.9))] font-['Poppins'] text-[16px] font-semibold leading-[22.4px] tracking-[-0.8px]">
          Format
        </p>
        <CustomSelect
          variant="secondary"
          textStart={true}
          options={formatOptions}
          value={formData.format}
          onChange={(value) => handleInputChange('format', value)}
        />
      </div>

      <div className="flex flex-col w-full sm:flex-row mt-auto items-center justify-center gap-4">
        <CustomButton
          variant="secondary"
          onClick={handleGenerateReport}
          disabled={loading}
        >
          {loading ? 'Generating...' : 'Generate Report'}
        </CustomButton>
        <CustomButton variant="third" onClick={onCancel || (() => {})}>
          Cancel
        </CustomButton>
      </div>
    </div>
  )
}

