
export default function SettingsSkeleton() {
    return (
        <main className="settings">
        <div className="settings__content">
          <h1>Settings</h1>
          <hr />
          <section className="settings__subscription">
            <div className="settings__skeleton-heading"></div>
            <div className="settings__skeleton-details"></div>
          </section>
            <section className="settings__email">
            <div className="settings__skeleton-heading"></div>
            <div className="settings__skeleton-details"></div>
            </section>
            
        </div>
      </main>
    )
}