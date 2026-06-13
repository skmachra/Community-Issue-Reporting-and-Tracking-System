export default function TermsPage() {
    return (
        <div className="max-w-4xl mx-auto p-6">
            <div className="bg-white border rounded-2xl p-8">
                <h1 className="text-3xl font-semibold mb-6">Terms of Use</h1>

                <div className="space-y-6 text-gray-700">
                    <section>
                        <h2 className="font-semibold mb-2">Acceptable Use</h2>

                        <p>
                            CivicTrack may only be used for reporting genuine civic,
                            sanitation, infrastructure, encroachment, and public-safety
                            issues.
                        </p>
                    </section>

                    <section>
                        <h2 className="font-semibold mb-2">Prohibited Activities</h2>

                        <p>
                            Users must not submit false, abusive, discriminatory, defamatory,
                            or misleading reports. Reports targeting individuals or
                            communities are prohibited.
                        </p>
                    </section>

                    <section>
                        <h2 className="font-semibold mb-2">Moderation</h2>

                        <p>
                            Administrators may review, reject, remove, or classify reports as
                            Spam or False Report when necessary.
                        </p>
                    </section>

                    <section>
                        <h2 className="font-semibold mb-2">Anonymous Reporting</h2>

                        <p>
                            Users may choose anonymous reporting. Anonymous submissions remain
                            subject to moderation and verification procedures.
                        </p>
                    </section>

                    <section>
                        <h2 className="font-semibold mb-2">Limitation of Liability</h2>

                        <p>
                            CivicTrack provides a reporting platform and does not guarantee
                            resolution of every complaint by municipal authorities.
                        </p>
                    </section>

                    <section>
                        <h2 className="font-semibold mb-2">Account Responsibility</h2>

                        <p>
                            Users are responsible for maintaining the security of their
                            account credentials and ensuring the accuracy of submitted
                            information.
                        </p>
                    </section>
                </div>
            </div>
        </div>
    );
}
