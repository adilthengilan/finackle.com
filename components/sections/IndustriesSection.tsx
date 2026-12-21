export function IndustriesSection() {
  return (
    <section className="s" id="who" style={{ paddingTop: '20px' }}>
      <div className="wrap">
        <div className="sh">
          <div>
            <span className="lbl">Made for the way you operate</span>
            <h2>
              Finance that understands your <span className="g">kind of business</span>.
            </h2>
          </div>
          <p>
            Different models bring different pressures. We make the financial picture useful for
            the business you’re actually running.
          </p>
        </div>
        <div className="inds">
          <div className="ind rv">
            <h3>E-commerce</h3>
            <p>Marketplace and gateway fees, refunds, COD collections and margin by channel.</p>
            <span className="q">“Which channel actually makes money?”</span>
          </div>
          <div className="ind rv">
            <h3>F&amp;B &amp; restaurants</h3>
            <p>Daily sales, food cost, delivery commissions and branch performance.</p>
            <span className="q">“Are delivery orders helping or hurting?”</span>
          </div>
          <div className="ind rv">
            <h3>Trading &amp; distribution</h3>
            <p>Inventory, supplier payments, credit control and working capital.</p>
            <span className="q">“Why is cash tight when sales are up?”</span>
          </div>
          <div className="ind rv">
            <h3>Professional services</h3>
            <p>Project margins, utilisation, billing cycles and collections.</p>
            <span className="q">“Which clients are worth the effort?”</span>
          </div>
        </div>
      </div>
    </section>
  );
}
