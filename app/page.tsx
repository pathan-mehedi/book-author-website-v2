import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Star, ArrowRight, BookOpen, Award, Users, Quote, Sparkles, TrendingUp } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { AnimatedCounter } from "@/components/animated-counter"

const featuredBooks = [
  {
    id: 1,
    title: "Whispers of the Ancient Forest",
    cover: "/placeholder.svg?height=400&width=300&text=Book+Cover+1",
    price: "$26.99",
    rating: 4.9,
    reviews: 3247,
    genre: "Fantasy",
    bestseller: true,
    description:
      "An enchanting journey through mystical realms where ancient magic still flows through the veins of the earth.",
  },
  {
    id: 2,
    title: "Neon Dreams & Silicon Hearts",
    cover: "/placeholder.svg?height=400&width=300&text=Book+Cover+2",
    price: "$24.99",
    rating: 4.7,
    reviews: 2156,
    genre: "Cyberpunk",
    bestseller: false,
    description:
      "A cyberpunk thriller exploring love, identity, and consciousness in a world where humanity meets artificial intelligence.",
  },
  {
    id: 3,
    title: "The Lighthouse Keeper's Daughter",
    cover: "/placeholder.svg?height=400&width=300&text=Book+Cover+3",
    price: "$22.99",
    rating: 4.8,
    reviews: 4521,
    genre: "Historical Fiction",
    bestseller: true,
    description:
      "A sweeping historical saga of love, loss, and redemption set against the rugged coastlines of 19th century Maine.",
  },
]

const stats = [
  {
    icon: BookOpen,
    label: "Published Works",
    value: 18,
    color: "text-emerald-600",
    bgColor: "from-emerald-100 to-teal-100",
    iconBg: "bg-emerald-50",
  },
  {
    icon: Award,
    label: "Literary Awards",
    value: 12,
    color: "text-amber-600",
    bgColor: "from-amber-100 to-orange-100",
    iconBg: "bg-amber-50",
  },
  {
    icon: Users,
    label: "Global Readers",
    value: 3.2,
    suffix: "M",
    color: "text-blue-600",
    bgColor: "from-blue-100 to-indigo-100",
    iconBg: "bg-blue-50",
  },
  {
    icon: Star,
    label: "Average Rating",
    value: 4.9,
    decimals: 1,
    color: "text-rose-600",
    bgColor: "from-rose-100 to-pink-100",
    iconBg: "bg-rose-50",
  },
]

const testimonials = [
  {
    id: 1,
    name: "Dr. Elena Rodriguez",
    role: "Literary Critic, The Times",
    avatar: "ER",
    rating: 5,
    text: "Victoria's prose flows like poetry, each sentence carefully crafted to transport readers into worlds both familiar and extraordinary. A true master of contemporary literature.",
    gradient: "from-emerald-500 to-teal-500",
  },
  {
    id: 2,
    name: "James Chen",
    role: "Book Club President",
    avatar: "JC",
    rating: 5,
    text: "Our book club has read every single one of Victoria's novels. Her ability to weave complex characters with intricate plots is unmatched in modern fiction.",
    gradient: "from-blue-500 to-indigo-500",
  },
  {
    id: 3,
    name: "Isabella Thompson",
    role: "Indie Bookstore Owner",
    avatar: "IT",
    rating: 5,
    text: "Victoria's books fly off our shelves faster than we can stock them. Her storytelling creates an emotional connection that readers can't resist.",
    gradient: "from-rose-500 to-pink-500",
  },
]

export default function HomePage() {
  return (
    <div className="min-h-screen font-serif">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 py-20 lg:py-32 overflow-hidden">
        {/* Decorative Elements */}
        <div className="absolute top-20 left-10 w-32 h-32 bg-emerald-200/30 rounded-full blur-2xl" />
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-blue-200/30 rounded-full blur-2xl" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-indigo-100/20 rounded-full blur-3xl" />

        <div className="container mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-10">
              <div className="space-y-6">
                <div className="flex items-center gap-3">
                  <Sparkles className="h-6 w-6 text-amber-500" />
                  <Badge variant="outline" className="border-emerald-300 text-emerald-700 bg-emerald-50 font-medium">
                    Award-Winning Novelist
                  </Badge>
                </div>
                <h1 className="text-6xl lg:text-8xl font-bold leading-tight text-slate-800">
                  Victoria
                  <span className="block text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 via-blue-600 to-indigo-600">
                    Ashworth
                  </span>
                </h1>
                <p className="text-2xl lg:text-3xl text-slate-600 leading-relaxed font-light">
                  Weaving tales that bridge the gap between dreams and reality, one page at a time.
                </p>
              </div>

              <div className="flex flex-wrap gap-6">
                <Link href="/books">
                  <Button
                    size="lg"
                    className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 px-8 py-4 text-lg"
                  >
                    <BookOpen className="mr-3 h-6 w-6" />
                    Discover My Books
                  </Button>
                </Link>
                <Link href="/about">
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-2 border-slate-300 text-slate-700 hover:bg-slate-50 bg-transparent px-8 py-4 text-lg font-medium"
                  >
                    About Victoria
                  </Button>
                </Link>
              </div>

              {/* Enhanced Animated Stats */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 pt-12">
                {stats.map((stat, index) => (
                  <div key={index} className="group">
                    <div
                      className={`bg-gradient-to-br ${stat.bgColor} rounded-3xl p-6 shadow-lg hover:shadow-2xl transition-all duration-500 group-hover:scale-105 border border-white/50 backdrop-blur-sm`}
                    >
                      <div className={`${stat.iconBg} rounded-2xl p-3 w-fit mb-4 shadow-md`}>
                        <stat.icon className={`h-8 w-8 ${stat.color}`} />
                      </div>
                      <div className={`text-4xl font-bold ${stat.color} mb-2 tracking-tight`}>
                        <AnimatedCounter
                          end={stat.value}
                          duration={2500 + index * 200} // Stagger animations
                          decimals={stat.decimals || 0}
                          suffix={stat.suffix || ""}
                        />
                      </div>
                      <div className="text-sm text-slate-600 font-medium tracking-wide">{stat.label}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="relative z-10">
                <div className="bg-gradient-to-br from-white to-blue-50 p-8 rounded-3xl shadow-2xl">
                  <Image
                    src="/placeholder.svg?height=600&width=500&text=Victoria+Ashworth"
                    alt="Victoria Ashworth - Award-winning Author"
                    width={500}
                    height={600}
                    className="rounded-2xl"
                    priority
                  />
                </div>
              </div>
              <div className="absolute inset-0 bg-gradient-to-tr from-emerald-200/20 to-blue-200/20 rounded-3xl transform rotate-6 scale-105" />
              <div className="absolute -top-6 -right-6 w-24 h-24 bg-amber-200 rounded-full flex items-center justify-center shadow-lg">
                <Award className="h-12 w-12 text-amber-600" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Author Journey Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div className="space-y-10">
              <div className="space-y-6">
                <div className="flex items-center gap-3">
                  <TrendingUp className="h-6 w-6 text-emerald-600" />
                  <Badge variant="outline" className="border-blue-300 text-blue-700 bg-blue-50 font-medium">
                    Literary Journey
                  </Badge>
                </div>
                <h2 className="text-5xl lg:text-6xl font-bold text-slate-800 leading-tight">
                  Crafting Stories That
                  <span className="block text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-blue-600">
                    Resonate Forever
                  </span>
                </h2>
                <p className="text-xl text-slate-600 leading-relaxed font-light">
                  For over fifteen years, Victoria Ashworth has been creating literary works that explore the depths of
                  human experience, blending contemporary themes with timeless storytelling traditions.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-8">
                <div className="space-y-3">
                  <div className="text-4xl font-bold text-emerald-600">
                    <AnimatedCounter end={28} duration={2000} />
                  </div>
                  <div className="text-sm text-slate-600 font-medium">Countries Published</div>
                </div>
                <div className="space-y-3">
                  <div className="text-4xl font-bold text-blue-600">
                    <AnimatedCounter end={750} suffix="K+" duration={2200} />
                  </div>
                  <div className="text-sm text-slate-600 font-medium">Copies Sold Annually</div>
                </div>
                <div className="space-y-3">
                  <div className="text-4xl font-bold text-indigo-600">
                    <AnimatedCounter end={4.9} decimals={1} suffix="★" duration={2400} />
                  </div>
                  <div className="text-sm text-slate-600 font-medium">Reader Satisfaction</div>
                </div>
                <div className="space-y-3">
                  <div className="text-4xl font-bold text-rose-600">
                    <AnimatedCounter end={20} suffix="+" duration={2600} />
                  </div>
                  <div className="text-sm text-slate-600 font-medium">Years of Excellence</div>
                </div>
              </div>

              <div className="flex flex-wrap gap-6">
                <Link href="/about">
                  <Button
                    size="lg"
                    className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white px-8 py-4 text-lg"
                  >
                    Explore Victoria's Story
                  </Button>
                </Link>
                <Link href="/blog">
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-2 border-emerald-300 text-emerald-700 hover:bg-emerald-50 bg-transparent px-8 py-4 text-lg font-medium"
                  >
                    Latest Insights
                  </Button>
                </Link>
              </div>
            </div>

            <div className="relative">
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-6">
                  <div className="bg-gradient-to-br from-emerald-50 to-teal-50 p-8 rounded-3xl border border-emerald-100 hover:shadow-lg transition-all duration-300">
                    <Award className="h-12 w-12 text-emerald-600 mb-4" />
                    <h3 className="text-xl font-bold text-slate-800 mb-3">Literary Excellence</h3>
                    <p className="text-slate-600 font-light">
                      Recipient of prestigious awards including the National Book Critics Circle Award and PEN/Faulkner
                      Award
                    </p>
                  </div>
                  <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-8 rounded-3xl border border-blue-100 hover:shadow-lg transition-all duration-300">
                    <Users className="h-12 w-12 text-blue-600 mb-4" />
                    <h3 className="text-xl font-bold text-slate-800 mb-3">Global Impact</h3>
                    <p className="text-slate-600 font-light">
                      Building bridges across cultures through universal themes of love, hope, and human resilience
                    </p>
                  </div>
                </div>
                <div className="space-y-6 pt-12">
                  <div className="bg-gradient-to-br from-rose-50 to-pink-50 p-8 rounded-3xl border border-rose-100 hover:shadow-lg transition-all duration-300">
                    <BookOpen className="h-12 w-12 text-rose-600 mb-4" />
                    <h3 className="text-xl font-bold text-slate-800 mb-3">Bestselling Legacy</h3>
                    <p className="text-slate-600 font-light">
                      Multiple novels featured on international bestseller lists and book club selections
                    </p>
                  </div>
                  <div className="bg-gradient-to-br from-amber-50 to-orange-50 p-8 rounded-3xl border border-amber-100 hover:shadow-lg transition-all duration-300">
                    <Star className="h-12 w-12 text-amber-600 mb-4" />
                    <h3 className="text-xl font-bold text-slate-800 mb-3">Critical Acclaim</h3>
                    <p className="text-slate-600 font-light">
                      Consistently praised by critics for innovative storytelling and profound character development
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Books Section */}
      <section className="py-24 bg-gradient-to-br from-slate-50 to-blue-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-20">
            <div className="flex items-center justify-center gap-3 mb-6">
              <Sparkles className="h-6 w-6 text-amber-500" />
              <Badge variant="outline" className="border-emerald-300 text-emerald-700 bg-emerald-50 font-medium">
                Featured Collection
              </Badge>
            </div>
            <h2 className="text-5xl lg:text-6xl font-bold text-slate-800 mb-6">Literary Masterpieces</h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto font-light">
              Discover the acclaimed novels that have captivated readers worldwide and earned critical recognition
              across the literary landscape.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
            {featuredBooks.map((book, index) => (
              <Card
                key={book.id}
                className="group hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-3 bg-white/80 backdrop-blur-sm border-0 shadow-lg"
              >
                <CardContent className="p-0">
                  <div className="relative overflow-hidden rounded-t-2xl">
                    {book.bestseller && (
                      <Badge className="absolute top-6 left-6 z-10 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-semibold px-4 py-2">
                        Bestseller
                      </Badge>
                    )}
                    <div className="absolute top-6 right-6 z-10 bg-white/90 backdrop-blur-sm rounded-full p-2">
                      <Star className="h-5 w-5 text-amber-500 fill-current" />
                    </div>
                    <Image
                      src={book.cover || "/placeholder.svg"}
                      alt={`${book.title} book cover`}
                      width={300}
                      height={400}
                      className="w-full h-96 object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>

                  <div className="p-8 space-y-6">
                    <div>
                      <Badge variant="outline" className="mb-4 border-blue-200 text-blue-700 bg-blue-50 font-medium">
                        {book.genre}
                      </Badge>
                      <h3 className="text-2xl font-bold text-slate-800 mb-4 leading-tight">{book.title}</h3>
                      <p className="text-slate-600 font-light leading-relaxed">{book.description}</p>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="flex items-center" aria-label={`Rating: ${book.rating} out of 5 stars`}>
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`h-5 w-5 ${
                              i < Math.floor(book.rating) ? "text-amber-400 fill-current" : "text-slate-300"
                            }`}
                          />
                        ))}
                      </div>
                      <span className="text-slate-600 font-medium">
                        {book.rating} ({book.reviews.toLocaleString()} reviews)
                      </span>
                    </div>

                    <div className="flex items-center justify-between pt-6 border-t border-slate-100">
                      <span className="text-3xl font-bold text-emerald-600">{book.price}</span>
                      <Button className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white px-6 py-3 text-lg">
                        Purchase Now
                        <ArrowRight className="ml-2 h-5 w-5" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-16">
            <Link href="/books">
              <Button
                size="lg"
                variant="outline"
                className="border-2 border-emerald-600 text-emerald-600 hover:bg-emerald-50 bg-transparent px-10 py-4 text-lg font-medium"
              >
                Explore Complete Collection
                <ArrowRight className="ml-3 h-6 w-6" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Reader Testimonials Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-20">
            <div className="flex items-center justify-center gap-3 mb-6">
              <Quote className="h-6 w-6 text-blue-500" />
              <Badge variant="outline" className="border-blue-300 text-blue-700 bg-blue-50 font-medium">
                Reader Voices
              </Badge>
            </div>
            <h2 className="text-5xl lg:text-6xl font-bold text-slate-800 mb-6">What Critics & Readers Say</h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto font-light">
              Discover why Victoria's work has earned acclaim from literary critics, book clubs, and readers around the
              world.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 mb-20">
            {testimonials.map((testimonial) => (
              <Card
                key={testimonial.id}
                className="relative overflow-hidden bg-white shadow-lg hover:shadow-xl transition-all duration-300 border-0"
              >
                <CardContent className="p-10">
                  <div className="flex items-center mb-6" aria-label={`${testimonial.rating} star rating`}>
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-6 w-6 text-amber-400 fill-current" />
                    ))}
                  </div>
                  <blockquote className="text-slate-700 mb-8 text-lg font-light leading-relaxed italic">
                    <Quote className="h-6 w-6 text-slate-300 mb-4" />
                    {testimonial.text}
                  </blockquote>
                  <div className="flex items-center gap-4">
                    <div
                      className={`w-16 h-16 bg-gradient-to-br ${testimonial.gradient} rounded-2xl flex items-center justify-center text-white font-bold text-lg shadow-lg`}
                    >
                      {testimonial.avatar}
                    </div>
                    <div>
                      <div className="font-bold text-slate-800 text-lg">{testimonial.name}</div>
                      <div className="text-slate-600 font-medium">{testimonial.role}</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Review Statistics */}
          <div className="bg-gradient-to-r from-slate-50 to-blue-50 rounded-3xl p-12 lg:p-16 border border-slate-100">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 text-center">
              <div className="space-y-4">
                <div className="text-5xl font-bold text-emerald-600">
                  <AnimatedCounter end={75} suffix="K+" duration={2000} />
                </div>
                <div className="text-slate-700 font-semibold text-lg">Five-Star Reviews</div>
                <div className="flex justify-center" aria-label="5 star rating">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-amber-400 fill-current" />
                  ))}
                </div>
              </div>
              <div className="space-y-4">
                <div className="text-5xl font-bold text-blue-600">
                  <AnimatedCounter end={4.9} decimals={1} duration={2200} />
                </div>
                <div className="text-slate-700 font-semibold text-lg">Average Rating</div>
                <div className="text-slate-500 font-medium">Across all platforms</div>
              </div>
              <div className="space-y-4">
                <div className="text-5xl font-bold text-indigo-600">
                  <AnimatedCounter end={98} suffix="%" duration={2400} />
                </div>
                <div className="text-slate-700 font-semibold text-lg">Recommendation Rate</div>
                <div className="text-slate-500 font-medium">Would recommend to others</div>
              </div>
              <div className="space-y-4">
                <div className="text-5xl font-bold text-rose-600">
                  <AnimatedCounter end={3.2} suffix="M+" decimals={1} duration={2600} />
                </div>
                <div className="text-slate-700 font-semibold text-lg">Satisfied Readers</div>
                <div className="text-slate-500 font-medium">Global community</div>
              </div>
            </div>
          </div>

          {/* Call to Action */}
          <div className="text-center mt-16">
            <p className="text-xl text-slate-600 mb-8 font-light">
              Join millions of readers who have discovered their next literary obsession
            </p>
            <div className="flex flex-wrap justify-center gap-6">
              <Link href="/books">
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white px-10 py-4 text-lg"
                >
                  Start Reading Today
                  <ArrowRight className="ml-3 h-6 w-6" />
                </Button>
              </Link>
              <Button
                size="lg"
                variant="outline"
                className="border-2 border-blue-300 text-blue-700 hover:bg-blue-50 bg-transparent px-10 py-4 text-lg font-medium"
              >
                Read More Reviews
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="relative py-28 bg-gradient-to-br from-emerald-600 via-teal-600 to-blue-700 overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-blue-300/20 rounded-full blur-3xl" />
          <div className="absolute top-1/2 left-0 w-64 h-64 bg-teal-300/10 rounded-full blur-2xl" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-5xl mx-auto text-center">
            {/* Icon */}
            <div className="inline-flex items-center justify-center w-20 h-20 bg-white/20 backdrop-blur-sm rounded-3xl mb-10 border border-white/30 shadow-lg">
              <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                />
              </svg>
            </div>

            {/* Content */}
            <div className="space-y-8 mb-16">
              <h2 className="text-5xl lg:text-7xl font-bold text-white leading-tight">
                Join the
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-amber-300 to-orange-300">
                  Literary Circle
                </span>
              </h2>
              <p className="text-2xl lg:text-3xl text-emerald-100 max-w-3xl mx-auto leading-relaxed font-light">
                Become part of an exclusive community of{" "}
                <span className="font-semibold">
                  <AnimatedCounter end={75} suffix="K+" duration={2000} />
                </span>{" "}
                readers who receive first access to new releases, author insights, and literary discussions.
              </p>
            </div>

            {/* Newsletter Form */}
            <div className="max-w-2xl mx-auto">
              <form className="relative group">
                <div className="absolute -inset-2 bg-gradient-to-r from-amber-400 to-orange-400 rounded-3xl blur opacity-30 group-hover:opacity-50 transition duration-500" />
                <div className="relative bg-white/15 backdrop-blur-lg rounded-3xl p-3 border border-white/30 shadow-2xl">
                  <div className="flex flex-col justify-center items-center lg:flex-row gap-4">
                    <div className="relative flex-1">
                      <input
                        type="email"
                        placeholder="Enter your email address"
                        required
                        className="w-full px-8 py-6 bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl text-white text-lg placeholder-emerald-100 focus:outline-none focus:ring-2 focus:ring-amber-400/50 focus:border-transparent transition-all duration-300"
                      />
                      <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-amber-400/10 to-orange-400/10 opacity-0 hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                    </div>
                    <Button
                      type="submit"
                      className="px-10 py-6 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-bold rounded-2xl shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 border-0 text-lg"
                    >
                      Join the Circle
                      <ArrowRight className="ml-3 h-6 w-6" />
                    </Button>
                  </div>
                </div>
              </form>

              {/* Trust Indicators */}
              <div className="flex items-center justify-center gap-8 mt-12 text-emerald-100 text-lg">
                <div className="flex items-center gap-3">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span className="font-medium">Privacy Protected</span>
                </div>
                <div className="flex items-center gap-3">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                    <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                  </svg>
                  <span className="font-medium">Quality Content Only</span>
                </div>
                <div className="flex items-center gap-3">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span className="font-medium">Easy Unsubscribe</span>
                </div>
              </div>

              {/* Social Proof */}
              <div className="mt-16 pt-12 border-t border-white/20">
                <p className="text-emerald-100 mb-6 text-xl font-light">Trusted by literary enthusiasts worldwide</p>
                <div className="flex items-center justify-center gap-12 opacity-80">
                  <div className="text-white font-bold text-xl">
                    <AnimatedCounter end={75} suffix="K+ Members" duration={2000} />
                  </div>
                  <div className="w-2 h-2 bg-white/50 rounded-full" />
                  <div className="text-white font-bold text-xl">5★ Community Rating</div>
                  <div className="w-2 h-2 bg-white/50 rounded-full" />
                  <div className="text-white font-bold text-xl">Monthly Insights</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
