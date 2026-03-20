import React from 'react';
import Image from 'next/image';

export default function Page() {
  return (
    <main className="min-h-screen bg-white text-black p-8 md:p-16">
      <div className="max-w-5xl mx-auto">
        {/* Page 1 */}
        <section className="mb-16">
          <h1 className="text-3xl font-bold mb-2">OPERATIONAL ALPHA™: FORENSIC EXPENSE BENCHMARK</h1>
          <p className="text-lg mb-1"><strong>Prepared For:</strong> Property Owner</p>
          <p className="text-lg mb-1"><strong>Subject Property:</strong> THE PROXIMITY, 2020 Proximity Drive, Wilmington, NC</p>
          <p className="text-lg mb-8"><strong>Date:</strong> January 9, 2026</p>

          <h2 className="text-2xl font-bold mb-4">SUBJECT PROPERTY PROFILE</h2>
          <table className="w-full border-collapse border border-black mb-8">
            <thead>
              <tr className="bg-gray-200">
                <th className="border border-black p-2">Property Name</th>
                <th className="border border-black p-2">Address</th>
                <th className="border border-black p-2">Units</th>
                <th className="border border-black p-2">Year Built</th>
                <th className="border border-black p-2">Year Renov</th>
                <th className="border border-black p-2">Revenue per unit</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border border-black p-2">THE PROXIMITY</td>
                <td className="border border-black p-2">2020 PROXIMITY DRIVE</td>
                <td className="border border-black p-2">292</td>
                <td className="border border-black p-2">2013</td>
                <td className="border border-black p-2">2013</td>
                <td className="border border-black p-2">$1,709</td>
              </tr>
            </tbody>
          </table>

          <h3 className="text-xl font-bold mb-2">Property Narrative:</h3>
          <p className="mb-4">THE PROXIMITY, located at 2020 Proximity Drive in Wilmington, NC, offers modern garden-style apartments built in 2013, featuring 292 units designed for market-rate living. The community is situated within an area boasting a median household income of $91,310 and a significant percentage of residents with bachelor&apos;s degrees or higher, contributing to its attractive demographic profile. The surrounding neighborhood emphasizes accessibility and convenience, being close to local amenities, schools, and parks. Additionally, the property benefits from a favorable rental market, with median rents around $1,465, while also accommodating a population that has seen significant growth since 2010.</p>

          <h2 className="text-2xl font-bold mb-4">OPPORTUNITY</h2>
          <p className="mb-4">While THE PROXIMITY is a strong revenue generator, significant value remains locked in operational inefficiencies—specifically in Other Expenses, Payroll, and Ancillary Income collection. We have applied a conservative remediation strategy, targeting a realistic closure of the performance gap rather than a full reset to the market median, accounting for property-specific nuances.</p>

          <h2 className="text-2xl font-bold mb-4">Financial Impact on Net Operating Income (NOI):</h2>
          <ul className="list-disc pl-6 mb-8">
            <li>Current Annual NOI: $4,012,080 ($1,145 x 292 x 12)</li>
            <li>Optimized Annual NOI: $4,541,184 ($1,296 x 292 x 12)</li>
            <li>Increase: 13.2%</li>
            <li>Asset Valuation $529,104 (Annual NOI Increase) / 6.0% Cap Rate = +$8,818,400</li>
          </ul>
        </section>

        {/* Page 2: Methodology */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-4">METHODOLOGY</h2>
          <h3 className="text-2xl font-bold mb-4">How We Engineer Value: The 7-Step Process</h3>
          <p className="mb-4">We don&apos;t rely on rules of thumb. We use a rigorous, data-backed methodology to find the efficiency gaps others miss.</p>
          <ol className="list-decimal pl-6 mb-8">
            <li className="mb-2"><strong>Verified Data Ingestion:</strong> We utilize our curated database of over 40,000 verified CMBS operating statements—actual financials, not survey guesses. We expertly organize this data to enable advanced valuation, and benchmark analyses that others cannot match.</li>
            <li className="mb-2"><strong>AI-Driven Comp Selection:</strong> Our AI analyzes comp data points to select the most relevant peer group based on vintage, location, and asset class. We generate a narrative justification for why each property was selected, ensuring you are benchmarking against true competitors.</li>
            <li className="mb-2"><strong>Forensic Line-Item Benchmarking:</strong> We strip your P&L down to the studs. We compare specific line items—Payroll, Repairs, Utilities, G&A—against the verified median of your peer group to expose anomalies.</li>
            <li className="mb-2"><strong>Performance Gap Identification:</strong> The system instantly flags underperforming categories, quantifying variances down to the dollar per unit.</li>
            <li className="mb-2"><strong>AI Diagnostic & Context:</strong> We don&apos;t just show you the numbers; we tell you what they mean. Our analysis articulates likely causes for underperformance, such as inefficiencies in vendor management, overstaffing relative to unit count, or missing ancillary revenue streams.</li>
            <li className="mb-2"><strong>Realistic Target Setting:</strong> We set realistic reduction targets based on the actual performance of your specific peer group—not impossible or theoretical.</li>
            <li className="mb-2"><strong>Quantified NOI Impact:</strong> We translate efficiency into equity. Every report concludes with a clear calculation: &quot;Achieving these targets will increase NOI by $X and Asset Value by $Y&quot;.</li>
          </ol>
        </section>

        {/* Page 3-5: Comparable Properties */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-4">SECTION 1: COMPARABLE PROPERTY SELECTION</h2>
          <p className="mb-8">Comparable properties were selected based on location, asset class, vintage, and demographic profile to ensure a meaningful operational benchmark.</p>
          
          <h3 className="text-2xl font-bold mb-4">The Preserve At Essex Farms</h3>
          <table className="w-full border-collapse border border-black mb-4">
            <thead>
              <tr className="bg-gray-200">
                <th className="border border-black p-2">Property Name</th>
                <th className="border border-black p-2">Address</th>
                <th className="border border-black p-2">Units</th>
                <th className="border border-black p-2">Year Built</th>
                <th className="border border-black p-2">Year Renov</th>
                <th className="border border-black p-2">Revenue per unit</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border border-black p-2">The Preserve At Essex Farms</td>
                <td className="border border-black p-2">West Ashley, Wilmington, NC</td>
                <td className="border border-black p-2">284</td>
                <td className="border border-black p-2">2015</td>
                <td className="border border-black p-2">2015</td>
                <td className="border border-black p-2">$1,490</td>
              </tr>
            </tbody>
          </table>
          <p className="mb-8"><strong>Relevance Narrative:</strong> The Preserve at Essex Farms is a modern garden-style apartment complex built in 2015, featuring 284 units and positioned just over 2 miles from the Subject Property. Its market-rate affordability aligns well with the Subject Property&apos;s similar pricing structure, making it an apt comparison. Additionally, the surrounding area&apos;s higher median rent suggests a healthy demand for rental units, similar to the benefits enjoyed by The Proximity. The combination of newer construction and competitive amenities contributes to its attractiveness for potential tenants.</p>

          <h3 className="text-2xl font-bold mb-4">WOODBRIDGE APARTMENTS</h3>
          <table className="w-full border-collapse border border-black mb-4">
            <thead>
              <tr className="bg-gray-200">
                <th className="border border-black p-2">Property Name</th>
                <th className="border border-black p-2">Address</th>
                <th className="border border-black p-2">Units</th>
                <th className="border border-black p-2">Year Built</th>
                <th className="border border-black p-2">Year Renov</th>
                <th className="border border-black p-2">Revenue per unit</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border border-black p-2">WOODBRIDGE APARTMENTS</td>
                <td className="border border-black p-2">2040 Ashley River Road, Wilmington, NC</td>
                <td className="border border-black p-2">198</td>
                <td className="border border-black p-2">1972</td>
                <td className="border border-black p-2">2003</td>
                <td className="border border-black p-2">$1,556</td>
              </tr>
            </tbody>
          </table>
          <p className="mb-8"><strong>Relevance Narrative:</strong> Woodbridge Apartments, built in 1972 but renovated in 2003, offers 198 units within a similar demographic profile to that of the Subject Property. Its location in a vibrant neighborhood, only a few miles from the Subject, makes it a relevant comparison. The property also exhibits a healthy revenue per unit and attractive rental rates, which can help assess market viability. The relatively low expense ratio is indicative of effective management, providing a potential benchmark for operational performance analysis.</p>

          <h3 className="text-2xl font-bold mb-4">Crowne At Live Oak Square</h3>
          <table className="w-full border-collapse border border-black mb-4">
            <thead>
              <tr className="bg-gray-200">
                <th className="border border-black p-2">Property Name</th>
                <th className="border border-black p-2">Address</th>
                <th className="border border-black p-2">Units</th>
                <th className="border border-black p-2">Year Built</th>
                <th className="border border-black p-2">Year Renov</th>
                <th className="border border-black p-2">Revenue per unit</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border border-black p-2">Crowne At Live Oak Square</td>
                <td className="border border-black p-2">3014 Reva Ridge Drive, Wilmington, NC</td>
                <td className="border border-black p-2">282</td>
                <td className="border border-black p-2">2016</td>
                <td className="border border-black p-2">2016</td>
                <td className="border border-black p-2">$1,619</td>
              </tr>
            </tbody>
          </table>
          <p className="mb-8"><strong>Relevance Narrative:</strong> Crowne at Live Oak Square, a garden-style community constructed in 2016, features 282 market-rate units and is within close proximity to the Subject Property. The property reflects a strong rental market with robust demographics, making it a likely competitor for The Proximity. With the same focus on quality design and community engagement, this Comp showcases amenities that attract similar tenant profiles. Its proximity to local attractions enhances its relevance for comparison.</p>

          <h3 className="text-2xl font-bold mb-4">THE STANDARD</h3>
          <table className="w-full border-collapse border border-black mb-4">
            <thead>
              <tr className="bg-gray-200">
                <th className="border border-black p-2">Property Name</th>
                <th className="border border-black p-2">Address</th>
                <th className="border border-black p-2">Units</th>
                <th className="border border-black p-2">Year Built</th>
                <th className="border border-black p-2">Year Renov</th>
                <th className="border border-black p-2">Revenue per unit</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border border-black p-2">THE STANDARD</td>
                <td className="border border-black p-2">2800 Jones Blvd, Wilmington, NC</td>
                <td className="border border-black p-2">280</td>
                <td className="border border-black p-2">2015</td>
                <td className="border border-black p-2">2015</td>
                <td className="border border-black p-2">$1,747</td>
              </tr>
            </tbody>
          </table>
          <p className="mb-8"><strong>Relevance Narrative:</strong> The Standard is a modern garden-style apartment community built in 2015, featuring 280 units and catering to a profile that aligns closely with that of the Subject Property. Located approximately 7 miles away, this property shows a strong income potential reflected in its higher revenue per unit. It also benefits from a demographic with a significant percentage of educated residents, similar to the THE PROXIMITY. This positioning makes it a relevant marker for evaluating market positioning and rental strategies.</p>

          <h3 className="text-2xl font-bold mb-4">SPRING VALLEY MHP AND APARTMENTS</h3>
          <table className="w-full border-collapse border border-black mb-4">
            <thead>
              <tr className="bg-gray-200">
                <th className="border border-black p-2">Property Name</th>
                <th className="border border-black p-2">Address</th>
                <th className="border border-black p-2">Units</th>
                <th className="border border-black p-2">Year Built</th>
                <th className="border border-black p-2">Year Renov</th>
                <th className="border border-black p-2">Revenue per unit</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border border-black p-2">SPRING VALLEY MHP AND APARTMENTS</td>
                <td className="border border-black p-2">1001 Spring Valley Drive, Wilmington, NC</td>
                <td className="border border-black p-2">210</td>
                <td className="border border-black p-2">1971</td>
                <td className="border border-black p-2">2016</td>
                <td className="border border-black p-2">$1,456</td>
              </tr>
            </tbody>
          </table>
          <p className="mb-8"><strong>Relevance Narrative:</strong> Spring Valley MHP and Apartments, although slightly different in property type, offers insights with its 210-unit setup and affordable housing approach, located about 8 miles from the Subject Property. It features a diverse population and addresses important community needs, which closely mirrors The Proximity’s focus on attracting a broad demographic. Its favorable rental rates and operational metrics provide useful context for an analysis on affordable housing performance against market-rate properties.</p>

          <h3 className="text-2xl font-bold mb-4">Summerville Station Apartments</h3>
          <table className="w-full border-collapse border border-black mb-4">
            <thead>
              <tr className="bg-gray-200">
                <th className="border border-black p-2">Property Name</th>
                <th className="border border-black p-2">Address</th>
                <th className="border border-black p-2">Units</th>
                <th className="border border-black p-2">Year Built</th>
                <th className="border border-black p-2">Year Renov</th>
                <th className="border border-black p-2">Revenue per unit</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border border-black p-2">Summerville Station Apartments</td>
                <td className="border border-black p-2">1660 Old Trolley Road, Wilmington, NC</td>
                <td className="border border-black p-2">200</td>
                <td className="border border-black p-2">1980</td>
                <td className="border border-black p-2">2020</td>
                <td className="border border-black p-2">$1,376</td>
              </tr>
            </tbody>
          </table>
          <p className="mb-8"><strong>Relevance Narrative:</strong> Summerville Station Apartments, a market-rate property built in 1980 and renovated in 2020, holds 200 units positioned further away at 10 miles but offers an important snapshot of rental dynamics within the region. With a similar unit structure and the potential for strong rental income, this Comp aids in understanding how properties in varying proximity could affect market strategies for The Proximity. The community&apos;s attractive features and recent renovations enhance its relevance as a comparative asset for valuation analysis.</p>
        </section>

        {/* Page 6: Operational Benchmarks */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-4">SECTION 2: OPERATIONAL BENCHMARKS</h2>
          <h3 className="text-2xl font-bold mb-4">Detailed Line-Item Performance:</h3>
          <p className="mb-8">The following table compares the Subject Property&apos;s monthly per-unit financial performance against the Median of the selected comparable properties.</p>
          <table className="w-full border-collapse border border-black mb-8">
            <thead>
              <tr className="bg-gray-200">
                <th className="border border-black p-2">Line Item</th>
                <th className="border border-black p-2">Subject Property</th>
                <th className="border border-black p-2">Comp Median</th>
                <th className="border border-black p-2">Variance ($)</th>
                <th className="border border-black p-2">Status</th>
              </tr>
            </thead>
            <tbody>
              {[
                { item: 'Base Rent', sub: '$1,824', comp: '$1,535', var: '+$289', status: 'Outperforming' },
                { item: 'Other Income', sub: '$114', comp: '$167', var: '-$53', status: 'Underperforming' },
                { item: 'Total Revenue', sub: '$1,938', comp: '$1,713', var: '+$225', status: 'Outperforming' },
                { item: 'RE Taxes', sub: '$213', comp: '$198', var: '+$15', status: 'Underperforming' },
                { item: 'Insurance', sub: '$72', comp: '$74', var: '-$2', status: 'Outperforming' },
                { item: 'Utilities', sub: '$79', comp: '$93', var: '-$14', status: 'Outperforming' },
                { item: 'Repairs & Main', sub: '$61', comp: '$36', var: '+$25', status: 'Underperforming' },
                { item: 'Management', sub: '$49', comp: '$52', var: '-$3', status: 'Outperforming' },
                { item: 'Payroll', sub: '$135', comp: '$112', var: '+$23', status: 'Underperforming' },
                { item: 'G&A', sub: '$35', comp: '$26', var: '+$9', status: 'Underperforming' },
                { item: 'Other Expenses', sub: '$117', comp: '$0', var: '+$117', status: 'Severe Underperformance' },
                { item: 'Total Expenses', sub: '$793', comp: '$585', var: '+$208', status: 'Underperforming' },
                { item: 'NOI', sub: '$1,145', comp: '$969', var: '+$176', status: 'Outperforming' },
              ].map((row, i) => (
                <tr key={i}>
                  <td className="border border-black p-2">{row.item}</td>
                  <td className="border border-black p-2">{row.sub}</td>
                  <td className="border border-black p-2">{row.comp}</td>
                  <td className="border border-black p-2">{row.var}</td>
                  <td className="border border-black p-2">{row.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        {/* Page 7-8: Diagnostics */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-4">SECTION 3: DIAGNOSTICS FOR EACH UNDERPERFORMING LINE-ITEMS</h2>
          
          <h3 className="text-2xl font-bold mb-2">Other Income</h3>
          <ul className="list-disc pl-6 mb-4">
            <li>Status: Underperforming</li>
            <li>The Data: Income is running at $114/unit vs median of $167/unit</li>
            <li>Remediation Strategy: Current collection is significantly below the $167 median. We recommend a forensic audit of the current fee schedule. While the median suggests $167, we are targeting $150 to account for potentially lower acceptance of bundled fees in this specific sub-market while still capturing the bulk of the opportunity.</li>
            <li>Target Improvement: Increase to $150/unit — Gain $36/unit.</li>
          </ul>

          <h3 className="text-2xl font-bold mb-2">Repairs & Maintenance</h3>
          <ul className="list-disc pl-6 mb-4">
            <li>Status: Underperforming</li>
            <li>The Data: Expenses are running at $61/unit vs median of $36/unit.</li>
            <li>Remediation Strategy: The median is $36, but the Subject is 13 years old, requiring more upkeep than newer comps. We are not assuming a full reduction to the median. Instead, we are targeting $48/unit, which allows for a reasonable &quot;mid-lifecycle&quot; premium while eliminating evident inefficiencies.</li>
            <li>Target Improvement: Reduce to $48/unit — Save $13/unit.</li>
          </ul>

          <h3 className="text-2xl font-bold mb-2">Payroll</h3>
          <ul className="list-disc pl-6 mb-4">
            <li>Status: Underperforming</li>
            <li>The Data: Expenses are running at $135/unit vs median of $112/unit</li>
            <li>Remediation Strategy: With 292 units, the property has excellent scale. However, we are budgeting $125 (above the $112 median) to ensure retention of high-performing senior staff. The target savings will come strictly from eliminating overtime and optimizing auxiliary labor, not headcount reduction.</li>
            <li>Target Improvement: Reduce to $125/unit — Save $10/unit.</li>
          </ul>

          <h3 className="text-2xl font-bold mb-2">Other Expenses</h3>
          <ul className="list-disc pl-6 mb-4">
            <li>Status: Severe Underperformance</li>
            <li>The Data: Expenses are running at $117/unit vs median of $0/unit.</li>
            <li>Remediation Strategy: A zero median indicates this is typically a negligible line item. We acknowledge $25/unit as a realistic &quot;miscellaneous&quot; operating budget for a property of this complexity. The remaining $92 represents capital items that should be reclassified to the balance sheet.</li>
            <li>Target Improvement: Reduce to $25/unit — Save $92/unit.</li>
          </ul>

          <h3 className="text-2xl font-bold mb-2">RE Taxes</h3>
          <ul className="list-disc pl-6 mb-4">
            <li>Status: Underperforming</li>
            <li>The Data: Expenses are running at $213/unit vs median of $198/unit.</li>
            <li>Remediation Strategy: No Improvement. The variance ($15) is minimal and likely structural due to the property&apos;s newer vintage (2013) compared to older comps in the set. A tax appeal is unlikely to yield meaningful operational alpha here.</li>
            <li>Target Improvement: None.</li>
          </ul>
        </section>

        {/* Page 9: NOI Optimization */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-4">SECTION 4: NOI OPTIMIZATION</h2>
          <table className="w-full border-collapse border border-black mb-8">
            <thead>
              <tr className="bg-gray-200">
                <th className="border border-black p-2">Line Item Optimization</th>
                <th className="border border-black p-2">Current Cost</th>
                <th className="border border-black p-2">Market Target</th>
                <th className="border border-black p-2">NOI Impact (Monthly)</th>
              </tr>
            </thead>
            <tbody>
              {[
                { item: 'Other Income Gain', cur: '$114', tar: '$150', imp: '+$36' },
                { item: 'Repairs Savings', cur: '$61', tar: '$48', imp: '+$13' },
                { item: 'Payroll Savings', cur: '$135', tar: '$125', imp: '+$10' },
                { item: 'Other Expenses Savings', cur: '$117', tar: '$25', imp: '+$92' },
                { item: 'RE Taxes Savings', cur: '$213', tar: '$213', imp: '$0' },
              ].map((row, i) => (
                <tr key={i}>
                  <td className="border border-black p-2">{row.item}</td>
                  <td className="border border-black p-2">{row.cur}</td>
                  <td className="border border-black p-2">{row.tar}</td>
                  <td className="border border-black p-2">{row.imp}</td>
                </tr>
              ))}
              <tr className="bg-gray-200 font-bold">
                <td className="border border-black p-2" colSpan={3}>Total Monthly Impact</td>
                <td className="border border-black p-2">+$151</td>
              </tr>
            </tbody>
          </table>

          <h3 className="text-2xl font-bold mb-2">Financial Impact Analysis on Net Operating Income (NOI):</h3>
          <ul className="list-disc pl-6 mb-4">
            <li>Current Annual NOI: $4,012,080 ($1,145 x 292 x 12)</li>
            <li>Optimized Annual NOI: $4,541,184 ($1,296 x 292 x 12)</li>
            <li>Increase: 13.2%</li>
            <li>Asset Valuation $529,104 (Annual NOI Increase) / 6.0% Cap Rate = +$8,818,400</li>
          </ul>
        </section>

        {/* Page 10: Benchmark Comparison Charts */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-4">SECTION 5: BENCHMARK COMPARISON CHARTS</h2>
          <div className="flex flex-col gap-0">
            <div className="relative w-full h-[600px]">
              <Image
                src="/chart1.png"
                alt="Benchmark Chart 1"
                fill
                className="object-contain"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="relative w-full h-[600px]">
              <Image
                src="/chart2.png"
                alt="Benchmark Chart 2"
                fill
                className="object-contain"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
