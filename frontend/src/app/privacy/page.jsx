export default function PrivacyPage() {
    return (
        <div className="max-w-4xl mx-auto p-6">
            <div className="bg-white border rounded-2xl p-8">
                <h1 className="text-3xl font-semibold mb-6">Privacy Policy</h1>

                <div className="space-y-6 text-gray-700">
                    <section>
                        <h2 className="font-semibold mb-2">Information We Collect</h2>

                        <p>
                            CivicTrack collects account information such as name and email
                            address, complaint details, uploaded photographs, location
                            information, and status updates required for issue reporting and
                            resolution.
                        </p>
                    </section>

                    <section>
                        <h2 className="font-semibold mb-2">Purpose of Collection</h2>

                        <p>
                            Data is collected solely for complaint verification, issue
                            tracking, municipal coordination, and service improvement.
                        </p>
                    </section>

                    <section>
                        <h2 className="font-semibold mb-2">Consent</h2>

                        <p>
                            By submitting a complaint, users consent to the collection and
                            processing of relevant personal data and location information
                            required for issue verification.
                        </p>
                    </section>

                    <section>
                        <h2 className="font-semibold mb-2">Data Sharing</h2>

                        <p>
                            Personal information is not publicly displayed. Only authorized
                            administrators can access complaint records necessary for
                            resolution.
                        </p>
                    </section>

                    <section>
                        <h2 className="font-semibold mb-2">User Rights</h2>

                        <p>
                            Users may request correction or deletion of their personal
                            information, subject to legal and operational requirements.
                        </p>
                    </section>

                    <section>
                        <h2 className="font-semibold mb-2">Data Security</h2>

                        <p>
                            CivicTrack uses authentication, authorization controls, and secure
                            storage mechanisms to protect user data.
                        </p>
                    </section>

                    <section>
                        <h2 className="font-semibold mb-2">DPDP Act 2023 Alignment</h2>

                        <p>
                            CivicTrack follows the principles of lawful consent, purpose
                            limitation, data minimization, transparency, and reasonable
                            security practices outlined in India's Digital Personal Data
                            Protection Act, 2023.
                        </p>
                    </section>
                </div>
            </div>
        </div>
    );
}
