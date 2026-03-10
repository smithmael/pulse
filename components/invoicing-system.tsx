'use client'

import { motion } from 'motion/react'
import { 
  FileText, 
  Download, 
  AlertCircle,
  Plus
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { useInvoices } from '@/hooks/use-invoices'

export function InvoicingSystem({ projectId, isFreelancer }: { projectId: string, isFreelancer: boolean }) {
  const { invoices, isLoading, isConfigured, createInvoice } = useInvoices(projectId)

  const handleCreateInvoice = async () => {
    try {
      await createInvoice()
    } catch (error: any) {
      alert(error.message || 'Failed to create invoice')
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-bold">Invoices</h3>
        {isFreelancer && (
          <Button size="sm" onClick={handleCreateInvoice} disabled={isLoading}>
            <Plus className="mr-2 h-4 w-4" />
            Generate Invoice
          </Button>
        )}
      </div>

      <div className="grid gap-4">
        {!isConfigured ? (
          <div className="text-center py-12 border-2 border-dashed border-amber-500/20 rounded-2xl bg-amber-500/5 space-y-3">
            <div className="w-10 h-10 rounded-full bg-amber-500/10 flex items-center justify-center text-amber-500 mx-auto">
              <AlertCircle className="h-5 w-5" />
            </div>
            <div className="space-y-1">
              <p className="text-sm font-bold">Invoicing Unavailable</p>
              <p className="text-xs text-muted-foreground px-8">Supabase environment variables are missing. Please configure them to enable automated invoicing.</p>
            </div>
          </div>
        ) : (
          <>
            {invoices.map((invoice) => (
              <Card key={invoice.id} className="border-white/5 bg-white/[0.01] hover:bg-white/[0.03] transition-colors">
                <CardContent className="p-4 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                      <FileText className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-bold">${invoice.amount.toFixed(2)}</p>
                      <p className="text-xs text-muted-foreground">Due {new Date(invoice.due_date).toLocaleDateString()}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Badge 
                      variant={
                        invoice.status === 'paid' ? 'success' : 
                        invoice.status === 'overdue' ? 'destructive' : 'secondary'
                      }
                      className="rounded-full"
                    >
                      {invoice.status}
                    </Badge>
                    <Button variant="ghost" size="icon" className="rounded-full">
                      <Download className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
            {invoices.length === 0 && (
              <div className="text-center py-8 border-2 border-dashed border-white/5 rounded-2xl">
                <p className="text-sm text-muted-foreground">No invoices generated yet.</p>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  )
}
