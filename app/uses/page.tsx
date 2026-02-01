import { genPageMetadata } from 'app/seo'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

export const metadata = genPageMetadata({ title: 'Uses' })

export default function UsesPage() {
  return (
    <div className="divide-y divide-gray-200 dark:divide-gray-700">
      <div className="space-y-2 pt-6 pb-8 md:space-y-5">
        <h1 className="text-3xl leading-9 font-extrabold tracking-tight text-gray-900 sm:text-4xl sm:leading-10 md:text-6xl md:leading-14 dark:text-gray-100">
          Uses
        </h1>
        <p className="text-lg leading-7 text-gray-500 dark:text-gray-400">
          Software and hardware tools I use on a daily basis.
        </p>
      </div>
      <div className="container space-y-8 py-8">
        <section>
          <h2 className="mb-4 text-2xl font-bold">Hardware</h2>
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>MacBook Pro 14"</CardTitle>
              </CardHeader>
              <CardContent>
                M1 Pro, 32GB RAM. The perfect balance of power and portability.
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Keychron K2</CardTitle>
              </CardHeader>
              <CardContent>Mechanical keyboard with Brown switches.</CardContent>
            </Card>
          </div>
        </section>

        <section>
          <h2 className="mb-4 text-2xl font-bold">Software</h2>
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>VS Code</CardTitle>
              </CardHeader>
              <CardContent>My daily driver. Extensive use of extensions.</CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Arc Browser</CardTitle>
              </CardHeader>
              <CardContent>
                A fresh take on browsing. Spaces and profiles feature is unmatched.
              </CardContent>
            </Card>
          </div>
        </section>
      </div>
    </div>
  )
}
