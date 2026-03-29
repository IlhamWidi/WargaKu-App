import { Link } from '@inertiajs/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function Pagination({ links }) {
    // Accept full Laravel paginator object: extract .links array and meta info
    const paginationLinks = Array.isArray(links) ? links : links?.links;
    const meta = Array.isArray(links)
        ? null
        : { from: links?.from, to: links?.to, total: links?.total };

    if (!paginationLinks || paginationLinks.length <= 3) return null;

    return (
        <div className="flex items-center justify-between border-t border-slate-100 px-2 py-4">
            <p className="text-sm text-slate-500">
                Menampilkan <span className="font-medium">{meta?.from || 1}</span> - <span className="font-medium">{meta?.to || 0}</span> dari{' '}
                <span className="font-medium">{meta?.total || 0}</span> data
            </p>
            <div className="flex items-center gap-1">
                {paginationLinks.map((link, index) => {
                    if (!link.url) {
                        return (
                            <span
                                key={index}
                                className="inline-flex h-9 items-center justify-center rounded-lg px-3 text-sm text-slate-300"
                                dangerouslySetInnerHTML={{ __html: link.label }}
                            />
                        );
                    }
                    return (
                        <Link
                            key={index}
                            href={link.url}
                            className={`inline-flex h-9 items-center justify-center rounded-lg px-3 text-sm font-medium transition-colors ${
                                link.active
                                    ? 'bg-royal-600 text-white shadow-md shadow-royal-500/25'
                                    : 'text-slate-600 hover:bg-slate-100'
                            }`}
                            dangerouslySetInnerHTML={{ __html: link.label }}
                        />
                    );
                })}
            </div>
        </div>
    );
}
