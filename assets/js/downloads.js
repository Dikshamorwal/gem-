/**
 * ============================================================================
 * ABC IT SOLUTIONS - PROFILE, CATALOGUE & BOQ ESTIMATOR DOWNLOAD GENERATOR
 * ============================================================================
 * Generates printable PDF-friendly dynamic documents for Company Profile,
 * Product Catalogue & BOQ Quotation Estimates based directly on APP_CONFIG data.
 */

window.DownloadManager = {
  /**
   * Download / Open Printable Company Profile
   */
  downloadCompanyProfile: function () {
    const config = window.APP_CONFIG;
    if (!config) return;

    const printWindow = window.open('', '_blank');
    if (!printWindow) {
      alert('Please allow popups to download the Company Profile.');
      return;
    }

    const htmlContent = `
      <!DOCTYPE html>
      <html lang="en">
      <head>
        <meta charset="UTF-8">
        <title>${config.company.name} - Official Company Profile</title>
        <style>
          body { font-family: Arial, sans-serif; color: #1e293b; margin: 30px; line-height: 1.6; }
          .header { border-bottom: 3px solid #2563eb; padding-bottom: 15px; margin-bottom: 25px; display: flex; justify-content: space-between; align-items: center; }
          .logo-title { font-size: 26px; font-weight: bold; color: #0f172a; }
          .tagline { color: #2563eb; font-size: 14px; margin-top: 4px; font-weight: bold; }
          .gem-box { background: #eff6ff; border: 1px solid #bfdbfe; padding: 12px 18px; border-radius: 6px; margin-bottom: 20px; }
          .badge { background: #16a34a; color: white; padding: 3px 8px; border-radius: 4px; font-size: 12px; font-weight: bold; }
          .grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-bottom: 20px; }
          h2 { color: #1e3a8a; border-bottom: 1px solid #cbd5e1; padding-bottom: 6px; font-size: 18px; margin-top: 25px; }
          table { width: 100%; border-collapse: collapse; margin-top: 10px; font-size: 13px; }
          th, td { border: 1px solid #cbd5e1; padding: 8px 12px; text-align: left; }
          th { background-color: #f1f5f9; color: #0f172a; }
          .footer { margin-top: 40px; border-top: 1px solid #cbd5e1; padding-top: 15px; font-size: 12px; color: #64748b; text-align: center; }
          @media print {
            .no-print { display: none; }
          }
        </style>
      </head>
      <body>
        <div class="no-print" style="background: #fef08a; padding: 10px; margin-bottom: 20px; border-radius: 6px; text-align: center;">
          <button onclick="window.print()" style="background: #2563eb; color: white; border: none; padding: 8px 20px; font-weight: bold; border-radius: 4px; cursor: pointer;">🖨️ Print / Save as PDF</button>
        </div>

        <div class="header">
          <div>
            <div class="logo-title">${config.company.name}</div>
            <div class="tagline">${config.company.tagline}</div>
          </div>
          <div style="text-align: right;">
            <span class="badge">Official GeM Vendor</span>
            <div style="font-size: 12px; color: #475569; margin-top: 5px;">ID: ${config.company.gemSellerId}</div>
          </div>
        </div>

        <div class="gem-box">
          <strong>Key Government & Enterprise Credentials:</strong><br>
          • <strong>GeM Seller ID:</strong> ${config.company.gemSellerId} | <strong>MSME Udyam:</strong> ${config.company.msmeUdyam}<br>
          • <strong>GSTIN:</strong> ${config.company.gstin} | <strong>PAN:</strong> ${config.company.panNumber}<br>
          • <strong>ISO Certifications:</strong> ${config.company.isoCertifications.join(', ')}
        </div>

        <h2>About Company Profile</h2>
        <p>${config.company.aboutText}</p>

        <div class="grid-2">
          <div>
            <h2>Mission Statement</h2>
            <p>${config.company.mission}</p>
          </div>
          <div>
            <h2>Vision Statement</h2>
            <p>${config.company.vision}</p>
          </div>
        </div>

        <h2>Why Choose ${config.company.name}</h2>
        <ul>
          ${config.company.whyChooseUsPoints.map(p => `<li><strong>${p.title}:</strong> ${p.desc}</li>`).join('')}
        </ul>

        <h2>Services Offered</h2>
        <table>
          <thead>
            <tr>
              <th>Service Name</th>
              <th>Service Details & Capability</th>
            </tr>
          </thead>
          <tbody>
            ${(config.solutions || []).map(s => `<tr><td><strong>${s.title}</strong></td><td>${s.longDesc || s.shortDesc}</td></tr>`).join('')}
          </tbody>
        </table>

        <h2>Corporate Office & Contact</h2>
        <p>
          <strong>Address:</strong> ${config.company.address.fullAddress}<br>
          <strong>Phone:</strong> ${config.company.phonePrimary} / ${config.company.phoneSecondary}<br>
          <strong>Email:</strong> ${config.company.emailPrimary} | ${config.company.emailSupport}
        </p>

        <div class="footer">
          Document generated on ${new Date().toLocaleDateString('en-IN')} | ${config.company.legalName} | Confidential & Official Specification Profile
        </div>
      </body>
      </html>
    `;

    printWindow.document.write(htmlContent);
    printWindow.document.close();
  },

  /**
   * Download / Open Printable Product Catalogue
   */
  downloadProductCatalog: function () {
    const config = window.APP_CONFIG;
    if (!config) return;

    const printWindow = window.open('', '_blank');
    if (!printWindow) {
      alert('Please allow popups to download the Product Catalogue.');
      return;
    }

    const htmlContent = `
      <!DOCTYPE html>
      <html lang="en">
      <head>
        <meta charset="UTF-8">
        <title>${config.company.name} - IT Hardware Product Catalogue</title>
        <style>
          body { font-family: Arial, sans-serif; color: #1e293b; margin: 30px; line-height: 1.5; }
          .header { border-bottom: 3px solid #2563eb; padding-bottom: 15px; margin-bottom: 20px; display: flex; justify-content: space-between; align-items: center; }
          .logo-title { font-size: 24px; font-weight: bold; color: #0f172a; }
          .tagline { color: #2563eb; font-size: 13px; font-weight: bold; }
          table { width: 100%; border-collapse: collapse; margin-top: 15px; font-size: 12px; }
          th, td { border: 1px solid #cbd5e1; padding: 10px; text-align: left; vertical-align: top; }
          th { background-color: #1e3a8a; color: white; font-size: 13px; }
          tr:nth-child(even) { background-color: #f8fafc; }
          .feature-tag { display: inline-block; background: #e0f2fe; color: #0369a1; padding: 2px 6px; border-radius: 3px; font-size: 11px; margin: 2px 2px 2px 0; }
          .gem-tag { background: #fef3c7; color: #92400e; font-weight: bold; padding: 2px 6px; border-radius: 3px; font-size: 11px; }
          .footer { margin-top: 30px; border-top: 1px solid #cbd5e1; padding-top: 10px; font-size: 11px; color: #64748b; text-align: center; }
        </style>
      </head>
      <body>
        <div class="no-print" style="background: #fef08a; padding: 10px; margin-bottom: 20px; border-radius: 6px; text-align: center;">
          <button onclick="window.print()" style="background: #2563eb; color: white; border: none; padding: 8px 20px; font-weight: bold; border-radius: 4px; cursor: pointer;">🖨️ Print / Save Catalogue as PDF</button>
        </div>

        <div class="header">
          <div>
            <div class="logo-title">${config.company.name} - IT Product Catalogue</div>
            <div class="tagline">GeM Registered Vendor ID: ${config.company.gemSellerId}</div>
          </div>
          <div style="text-align: right; font-size: 12px;">
            <strong>Procurement Hotline:</strong> ${config.company.phonePrimary}<br>
            <strong>Email:</strong> ${config.company.emailPrimary}
          </div>
        </div>

        <p style="font-size: 13px; color: #475569;">Below is the verified hardware catalog available for direct GeM procurement, custom tender bidding, and bulk corporate supply.</p>

        <table>
          <thead>
            <tr>
              <th style="width: 25%;">Product & Category</th>
              <th style="width: 20%;">Authorized Brands</th>
              <th style="width: 40%;">Key Features & Specifications</th>
              <th style="width: 15%;">GeM Category</th>
            </tr>
          </thead>
          <tbody>
            ${config.products.map(p => `
              <tr>
                <td>
                  <strong>${p.name}</strong><br>
                  <span style="font-size: 11px; color: #64748b;">${p.shortDesc}</span>
                </td>
                <td>
                  ${p.brands.map(b => `<span class="feature-tag">${b}</span>`).join(' ')}
                </td>
                <td>
                  <ul style="margin: 0; padding-left: 15px;">
                    ${p.features.map(f => `<li>${f}</li>`).join('')}
                  </ul>
                </td>
                <td>
                  <span class="gem-tag">${p.gemCategory}</span>
                </td>
              </tr>
            `).join('')}
          </tbody>
        </table>

        <div class="footer">
          ${config.company.legalName} | GSTIN: ${config.company.gstin} | MSME: ${config.company.msmeUdyam}<br>
          For GeM Custom Bids & Bulk Discounted Quotes, email ${config.company.emailPrimary}
        </div>
      </body>
      </html>
    `;

    printWindow.document.write(htmlContent);
    printWindow.document.close();
  },

  /**
   * Generate & Print BOQ Estimate Sheet
   */
  downloadBOQEstimatePDF: function (boqItems, subtotal, gst, grandTotal) {
    const config = window.APP_CONFIG;
    if (!config) return;

    const printWindow = window.open('', '_blank');
    if (!printWindow) {
      alert('Please allow popups to generate the BOQ Estimate PDF.');
      return;
    }

    const htmlContent = `
      <!DOCTYPE html>
      <html lang="en">
      <head>
        <meta charset="UTF-8">
        <title>${config.company.name} - GeM BOQ Tender Cost Estimate</title>
        <style>
          body { font-family: Arial, sans-serif; color: #1e293b; margin: 30px; line-height: 1.5; }
          .header { border-bottom: 3px solid #2563eb; padding-bottom: 12px; margin-bottom: 20px; display: flex; justify-content: space-between; align-items: center; }
          .logo-title { font-size: 22px; font-weight: bold; color: #0f172a; }
          .tagline { color: #2563eb; font-size: 12px; font-weight: bold; }
          table { width: 100%; border-collapse: collapse; margin-top: 15px; font-size: 12px; }
          th, td { border: 1px solid #cbd5e1; padding: 8px 10px; text-align: left; }
          th { background-color: #1e3a8a; color: white; font-size: 12px; }
          tr:nth-child(even) { background-color: #f8fafc; }
          .text-right { text-align: right; }
          .totals-box { margin-top: 20px; border: 1px solid #bfdbfe; background: #eff6ff; padding: 15px; border-radius: 6px; width: 320px; margin-left: auto; }
          .totals-row { display: flex; justify-content: space-between; margin-bottom: 6px; font-size: 13px; }
          .grand-total { border-top: 2px solid #2563eb; padding-top: 6px; font-weight: bold; font-size: 16px; color: #1e3a8a; }
          .disclaimer { margin-top: 30px; font-size: 11px; color: #64748b; border-top: 1px solid #e2e8f0; padding-top: 10px; }
        </style>
      </head>
      <body>
        <div class="no-print" style="background: #fef08a; padding: 10px; margin-bottom: 20px; border-radius: 6px; text-align: center;">
          <button onclick="window.print()" style="background: #2563eb; color: white; border: none; padding: 8px 20px; font-weight: bold; border-radius: 4px; cursor: pointer;">🖨️ Print / Save BOQ Estimate as PDF</button>
        </div>

        <div class="header">
          <div>
            <div class="logo-title">${config.company.name}</div>
            <div class="tagline">GeM Bidding & Tender Procurement Estimate Sheet</div>
          </div>
          <div style="text-align: right; font-size: 12px;">
            <strong>Ref No:</strong> BOQ-${Math.floor(100000 + Math.random() * 900000)}<br>
            <strong>Date:</strong> ${new Date().toLocaleDateString('en-IN')}<br>
            <strong>GeM ID:</strong> ${config.company.gemSellerId}
          </div>
        </div>

        <div style="background: #f1f5f9; padding: 10px 15px; border-radius: 6px; font-size: 12px; margin-bottom: 15px;">
          <strong>Supplier Credentials:</strong> GSTIN: ${config.company.gstin} | MSME: ${config.company.msmeUdyam} | ISO 9001:2015
        </div>

        <table>
          <thead>
            <tr>
              <th style="width: 10%;">S.No</th>
              <th style="width: 45%;">Hardware / Service Item</th>
              <th style="width: 15%; text-align: center;">Qty</th>
              <th style="width: 15%; text-align: right;">Unit Rate (₹)</th>
              <th style="width: 15%; text-align: right;">Amount (₹)</th>
            </tr>
          </thead>
          <tbody>
            ${boqItems.map((item, index) => `
              <tr>
                <td>${index + 1}</td>
                <td><strong>${item.name}</strong></td>
                <td style="text-align: center;">${item.qty}</td>
                <td style="text-align: right;">₹${item.unitPrice.toLocaleString('en-IN')}</td>
                <td style="text-align: right;">₹${(item.unitPrice * item.qty).toLocaleString('en-IN')}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>

        <div class="totals-box">
          <div class="totals-row">
            <span>Subtotal (Excl. GST):</span>
            <strong>₹${subtotal.toLocaleString('en-IN')}</strong>
          </div>
          <div class="totals-row">
            <span>GST @ 18%:</span>
            <strong>₹${gst.toLocaleString('en-IN')}</strong>
          </div>
          <div class="totals-row grand-total">
            <span>Estimated Total:</span>
            <span>₹${grandTotal.toLocaleString('en-IN')}</span>
          </div>
        </div>

        <div class="disclaimer">
          * Note: This is an indicative BOQ price estimate generated for GeM tender comparison and budgetary approval. Final pricing may vary based on exact OEM custom specifications, delivery location, and custom bidding SLA.
          <br><br>
          <strong>${config.company.legalName}</strong> | Contact: ${config.company.phonePrimary} | ${config.company.emailPrimary}
        </div>
      </body>
      </html>
    `;

    printWindow.document.write(htmlContent);
    printWindow.document.close();
  }
};
