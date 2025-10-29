export default function devFriendly() {
  return (
    <div className="mt-[72px] gap-4">
      <div className="flex justify-center mb-8">
        <h2>Developer-friendly authorization for every stack</h2>
      </div>
      <div className="flex w-[1152px] mx-auto items-start">
        <div>
          <div className="flex items-center gap-4">
            <img
              src="/assets/Frame 1000002556.png"
              alt="Vector"
              className="h-10 w-10 object-contain translate-y-[1px]"
            />
            <h2 className="font-bold text-xl">Open source foundation</h2>
          </div>
          <div className="mt-6">
            <p className="text-gray-600">
              Cerbos runs on an open source core, with the PDP powering open
              source access control trusted by developers.
            </p>
          </div>
        </div>
        <div>
          <div className="flex items-center gap-4 ">
            <img
              src="/assets/Frame 1000002556 (1).png"
              alt="Vector"
              className="h-10 w-10 object-contain translate-y-[1px]"
            />
            <h2 className="font-bold text-xl">RBAC, ABAC, PBAC</h2>
          </div>
          <div className="mt-6">
            <p className="text-gray-600">
              Implement RBAC, ABAC, PBAC models to enforce least-privilege
              authorization across all identities.
            </p>
          </div>
        </div>
        <div>
          <div className="flex items-center gap-4">
            <img
              src="/assets/Frame 1000002556 (2).png"
              alt="Vector"
              className="h-10 w-10 object-contain translate-y-[1px]"
            />
            <h2 className="font-bold text-xl">AI systems and workflows</h2>
          </div>
          <div className="mt-6">
            <p className="text-gray-600">
              Cerbos auth secures AI agents, RAG pipelines, and MCP servers with
              precise, contextual access control.
            </p>
          </div>
        </div>
        <div>
          <div className="flex items-center gap-4 ">
            <img
              src="/assets/Frame 1000002556 (3).png"
              alt="Vector"
              className="h-10 w-10 object-contain translate-y-[1px]"
            />
            <h2 className="font-bold text-xl">Trusted compliance</h2>
          </div>
          <div className="mt-6">
            <p className="text-gray-600">
              Log & audit access decisions with Cerbos authorization.
              Purpose-built authorization software for compliance and
              visibility.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
